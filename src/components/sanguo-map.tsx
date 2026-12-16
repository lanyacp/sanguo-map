'use client';

import { useEffect, useRef, useState } from 'react';
import 'maplibre-gl/dist/maplibre-gl.css';
import { CITIES } from '@/lib/cities';
import { BATTLES } from '@/lib/battles';

// maplibre-gl 仅在浏览器端动态加载，避免静态导出（Node 预渲染）时访问 window 报错
let maplibreMod: any = null;

export type MapDisplayMode = 'simple' | 'detailed';

/** 战役旗帜的年份窗口：只显示当前年份前后 15 年内的战役 */
const BATTLE_WINDOW = 15;

/** 地图内文字缩放系数：0.5 = 现在的一半大小 */
const LABEL_SCALE = 0.7;
const labelSize = (base: number) => Math.max(6, Math.round(base * LABEL_SCALE));
/** 地图内文字统一走楷体/宋体，避免黑体在古地图上显得生硬 */
const MAP_FONT = '"Kaiti SC", STKaiti, KaiTi, "Songti SC", STSong, SimSun, serif';
/** 路径节点圆圈按 0.7 缩放，保证仍可点中 */
const nodeSize = (base: number) => Math.round(base * 0.7);

interface SanguoMapProps {
  width?: number;
  height?: number;
  /** 高亮事件点（经度、纬度、颜色、ID） */
  highlightPoints?: Array<{ lon: number; lat: number; color: string; id: string }>;
  displayMode?: MapDisplayMode;
  /** 多人路径数组 */
  figurePaths?: Array<{
    figureId: string;
    figureName: string;
    color: string;
    points: Array<{ lon: number; lat: number; year: number; location: string; color: string }>;
  }>;
  /** 交集事件 */
  intersections?: Array<{
    figureA: { id: string; name: string; color: string };
    eventA: { year: number; lon: number; lat: number; location: string };
    figureB: { id: string; name: string; color: string };
    eventB: { year: number; lon: number; lat: number; location: string };
    distance: number;
    yearDiff: number;
  }>;
  /** 路径节点点击回调 (figureId, eventYear) */
  onNodeClick?: (figureId: string, eventYear: number) => void;
  /** 年份高亮圆点点击回调，参数为 `${figureId}-${year}` */
  onPointClick?: (pointId: string) => void;
  /** 当前激活节点 key (figureId-year) */
  activeNodeKey?: string | null;
  /** 当前年份激活的节点 keys 集合 */
  activeEventKeys?: Set<string>;
  /** 是否显示战役旗帜 */
  showBattles?: boolean;
  /** 当前年份：用于让战役旗帜按年份渐显，避免全国网点上旗帜堆叠 */
  nearYear?: number | null;
  /** 战役旗帜点击回调 */
  onBattleClick?: (battleId: string) => void;
  /** 高亮战役 id（当前年） */
  activeBattleId?: string | null;
  /** 外部容器：地图实例会挂到该元素上，供事件卡片浮层定位 */
  hostElement?: HTMLElement | null;
  /** 地图实例就绪回调：把真实实例交给事件卡片浮层，保证卡片跟随缩放/拖动 */
  onMapInstance?: (map: any) => void;
}

export interface GeoCity {
  name: string;
  lon: number;
  lat: number;
  pass?: boolean;
}

/** 路径节点记录：只建一次，切换激活态时仅改样式，不重建标记 */
interface PathNodeRecord {
  key: string;
  color: string;
  isEndpoint: boolean;
  nodeEl: HTMLButtonElement;
  labelEl: HTMLDivElement;
  labelMarker: any;
  baseFont: number;
  /** 标签基础纵向偏移（同地点多个节点会依次上移，避免叠字） */
  baseOffset: number;
}

/** 三国城池（由 cities 模块提供，此处保留导出兼容） */
export const SANGUO_CITIES_GEO: GeoCity[] = CITIES;

export function SanguoMap({
  displayMode = 'detailed',
  highlightPoints = [],
  figurePaths = [],
  intersections = [],
  onNodeClick,
  onPointClick,
  activeNodeKey = null,
  activeEventKeys,
  showBattles = true,
  nearYear = null,
  onBattleClick,
  activeBattleId = null,
  hostElement = null,
  onMapInstance,
}: SanguoMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  /** 年份高亮圆点（独立存放，避免互相清空） */
  const highlightMarkersRef = useRef<any[]>([]);
  /** 城池 / 关隘标记与名称 */
  const cityMarkersRef = useRef<any[]>([]);
  /** 省级行政区名称标签 */
  const provinceLabelsRef = useRef<Array<{ el: HTMLElement; marker: any }>>([]);
  /** 省级行政区要素（用于惰性创建名称标签） */
  const provinceFeaturesRef = useRef<any[]>([]);
  /** 路径图层标记（线、节点、标签） */
  const pathMarkersRef = useRef<any[]>([]);
  /** 路径节点记录：key = figureId-year */
  const pathNodesRef = useRef<Map<string, PathNodeRecord>>(new Map());
  // 轨迹标签避让函数（由路径 effect 注册，缩放到位后调用）
  const collisionResolverRef = useRef<(() => void) | null>(null);
  /** 战役旗帜 */
  const battleMarkersRef = useRef<any[]>([]);
  /** 随地图缩放联动的文字标签：id -> {el, base} */
  const zoomScaleElsRef = useRef<Map<string, { el: HTMLElement; base: number }>>(new Map());
  /** 回调放进 ref，避免父组件重新渲染导致整层标记重建 */
  const onNodeClickRef = useRef(onNodeClick);
  const onBattleClickRef = useRef(onBattleClick);
  const onPointClickRef = useRef(onPointClick);
  const [mapReady, setMapReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    onNodeClickRef.current = onNodeClick;
    onBattleClickRef.current = onBattleClick;
    onPointClickRef.current = onPointClick;
  }, [onNodeClick, onBattleClick, onPointClick]);

  // 初始化地图
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    let cancelled = false;

    // 地理数据与 maplibre 运行时并行加载，缩短首屏等待时间
    const geoDataPromise = Promise.all([
      fetch('/data/china-outline.json').then((r) => r.json()),
      fetch('/data/china-provinces.json').then((r) => r.json()),
      fetch('/data/china-rivers.json').then((r) => r.json()),
      fetch('/data/china-lakes.json').then((r) => r.json()),
    ]).catch(() => null);

    (async () => {
      const mod: any = (await import('maplibre-gl')).default;
      if (cancelled) return;
      maplibreMod = mod;

      const map = new mod.Map({
        container: containerRef.current,
        style: {
          version: 8,
          projection: { type: 'globe' },
          sources: {},
          layers: [
            { id: 'bg', type: 'background', paint: { 'background-color': '#c3d3cf' } },
          ],
        },
        center: [105, 34],
        zoom: 2.8,
        minZoom: 2.4,
        maxZoom: 12,
        maxPitch: 75,
        renderWorldCopies: false,
        attributionControl: false,
      });

      // 把底层错误显示出来，避免地图一直停在“正在铺开九州舆图”
      map.on('error', (e: unknown) => {
        const msg = String((e as { error?: { message?: string } })?.error?.message ?? e);
        console.error('[sanguo-map]', msg);
        setLoadError(`地图加载出错：${msg}`);
      });

      map.addControl(new mod.NavigationControl({ visualizePitch: true }), 'bottom-left');

      // 文字标签随地图缩放等级动态放大/缩小
      const applyZoomScale = () => {
        const z = map.getZoom();
        const scale = Math.min(2.8, Math.max(1, 1 + (z - 3) * 0.35));
        zoomScaleElsRef.current.forEach(({ el, base }, key) => {
          el.style.fontSize = `${Math.round(base * scale * 10) / 10}px`;
          // 缩小时路线标签会互相遮挡，放大到 z≥5 才显示
          if (key.startsWith('path-')) {
            el.style.display = z >= 5 ? '' : 'none';
          }
        });
      };
      map.on('zoom', applyZoomScale);
      map.on('zoomend', applyZoomScale);
      // 拖动/缩放后重新计算轨迹标签避让，保证任何两个标签不互相压住
      let collisionRaf = 0;
      const runCollisionResolver = () => {
        cancelAnimationFrame(collisionRaf);
        collisionRaf = requestAnimationFrame(() => collisionResolverRef.current?.());
      };
      map.on('moveend', runCollisionResolver);
      map.on('zoomend', runCollisionResolver);

      map.on('load', async () => {
        const geo = await geoDataPromise;
        if (!geo) {
          setLoadError('地图数据加载失败，请重新解压压缩包后再试。');
          return;
        }
        const [outline, provinces, rivers, lakes] = geo;

        // === 1. 中国陆地底色 ===
        map.addSource('china-outline', { type: 'geojson', data: outline });
        map.addLayer({
          id: 'land-fill',
          type: 'fill',
          source: 'china-outline',
          paint: { 'fill-color': '#aebd8a', 'fill-opacity': 1 },
        });

        // === 2. 海洋遮罩（中国外的区域淡化）===
        const holes: number[][][] = [];
        outline.features.forEach((f: { geometry: { type: string; coordinates: any } }) => {
          const geom = f.geometry;
          const polys: any[] = geom.type === 'MultiPolygon' ? geom.coordinates : [geom.coordinates];
          polys.forEach((poly) => {
            if (poly && poly[0]) holes.push(poly[0]);
          });
        });
        map.addSource('mask', {
          type: 'geojson',
          data: {
            type: 'Feature',
            geometry: {
              type: 'Polygon',
              coordinates: [[[-180, -85], [180, -85], [180, 85], [-180, 85], [-180, -85]], ...holes],
            },
          },
        });
        map.addLayer({
          id: 'mask',
          type: 'fill',
          source: 'mask',
          paint: { 'fill-color': '#ece1c6', 'fill-opacity': 0.42 },
        });

        // === 3. 省级行政区 ===
        provinceFeaturesRef.current = provinces.features || [];
        map.addSource('china-provinces', { type: 'geojson', data: provinces, generateId: true });
        map.addLayer({
          id: 'prov-fill',
          type: 'fill',
          source: 'china-provinces',
          paint: {
            'fill-color': '#e8d2a8',
            'fill-opacity': ['case',
              ['boolean', ['feature-state', 'hover'], false], 0.45,
              0.18,
            ],
          },
        });
        map.addLayer({
          id: 'prov-line',
          type: 'line',
          source: 'china-provinces',
          paint: { 'line-color': '#a98e5f', 'line-width': 0.75, 'line-opacity': 0.72 },
        });

        // === 4. 国界线（粗） ===
        map.addLayer({
          id: 'country-line',
          type: 'line',
          source: 'china-outline',
          paint: { 'line-color': '#7c5b31', 'line-width': 1.9, 'line-opacity': 0.66 },
        });

        // === 5. 河流 ===
        map.addSource('rivers', { type: 'geojson', data: rivers });
        map.addLayer({
          id: 'rivers-under',
          type: 'line',
          source: 'rivers',
          layout: { 'line-cap': 'round', 'line-join': 'round' },
          paint: { 'line-color': '#4f7d8c', 'line-opacity': 0.42, 'line-width': 1.6 },
        }, 'prov-line');
        map.addLayer({
          id: 'rivers',
          type: 'line',
          source: 'rivers',
          layout: { 'line-cap': 'round', 'line-join': 'round' },
          paint: { 'line-color': '#8fc0c6', 'line-opacity': 0.95, 'line-width': 0.8 },
        }, 'prov-line');

        // === 6. 湖泊 ===
        map.addSource('lakes', { type: 'geojson', data: lakes });
        map.addLayer({
          id: 'lakes',
          type: 'fill',
          source: 'lakes',
          paint: { 'fill-color': '#8cb8bf', 'fill-opacity': 0.78 },
        }, 'prov-line');

        // === 7. 省名标签由独立 effect 管理（切换显示模式不再重建地图） ===

        // 鼠标悬停省份高亮
        let hoveredId: string | number | null = null;
        map.on('mousemove', 'prov-fill', (e: any) => {
          const featureId = e.features?.[0]?.id;
          if (featureId === undefined || featureId === null) return;
          if (hoveredId !== null && hoveredId !== featureId) {
            map.setFeatureState({ source: 'china-provinces', id: hoveredId }, { hover: false });
          }
          hoveredId = featureId as number;
          map.setFeatureState({ source: 'china-provinces', id: hoveredId }, { hover: true });
        });
        map.on('mouseleave', 'prov-fill', () => {
          if (hoveredId !== null) {
            map.setFeatureState({ source: 'china-provinces', id: hoveredId }, { hover: false });
          }
          hoveredId = null;
        });

        setLoaded(true);
      });

      mapRef.current = map;
      onMapInstance?.(map);
      // 用微任务延迟设置，避免在 effect 中同步 setState
      queueMicrotask(() => setMapReady(true));
    })();

    return () => {
      cancelled = true;
      highlightMarkersRef.current.forEach((m) => m.remove());
      highlightMarkersRef.current = [];
      cityMarkersRef.current.forEach((m) => m.remove());
      cityMarkersRef.current = [];
      provinceLabelsRef.current.forEach(({ marker }) => marker.remove());
      provinceLabelsRef.current = [];
      pathMarkersRef.current.forEach((m) => m.remove());
      pathMarkersRef.current = [];
      pathNodesRef.current.clear();
      battleMarkersRef.current.forEach((m) => m.remove());
      battleMarkersRef.current = [];
      zoomScaleElsRef.current.clear();
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      setMapReady(false);
      setLoaded(false);
    };
  }, []);

  // 默认模式：高亮人物事件点（脉冲圆点）
  useEffect(() => {
    const maplibregl = maplibreMod;
    if (!mapReady || !mapRef.current || !loaded || !maplibregl) return;
    const map = mapRef.current;

    // 清除旧的高亮圆点（只清自己这一层）
    highlightMarkersRef.current.forEach((m) => m.remove());
    highlightMarkersRef.current = [];

    // 路径模式下不显示这些点
    if (figurePaths.length > 0) return;

    highlightPoints.forEach((point) => {
      const el = document.createElement('div');
      el.style.cssText = `
        width: 14px; height: 14px; border-radius: 50%;
        background: ${point.color}; border: 2.5px solid white;
        box-shadow: 0 0 0 4px ${point.color}55, 0 2px 6px rgba(0,0,0,0.3);
        cursor: pointer;
      `;
      el.title = '点击查看该人物当年事迹';
      el.addEventListener('click', () => onPointClickRef.current?.(point.id));
      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([point.lon, point.lat])
        .addTo(map);
      highlightMarkersRef.current.push(marker);
    });
  }, [highlightPoints, mapReady, loaded, figurePaths]);

  // 多人路径模式：多条路线 + 节点 + 交集标记
  useEffect(() => {
    const maplibregl = maplibreMod;
    if (!mapReady || !mapRef.current || !loaded || !maplibregl) return;
    const map = mapRef.current;

    // 清除旧路径标记和图层
    pathMarkersRef.current.forEach((m) => m.remove());
    pathMarkersRef.current = [];
    pathNodesRef.current.clear();
    [...zoomScaleElsRef.current.keys()].filter((k) => k.startsWith('path-')).forEach((k) => zoomScaleElsRef.current.delete(k));
    // 清除所有 journey-route-* 图层
    const layersToRemove = map.getStyle()?.layers?.map((l: any) => l.id).filter((id: string) => id.startsWith('journey-route-')) || [];
    layersToRemove.forEach((id: string) => {
      if (map.getLayer(id)) map.removeLayer(id);
    });
    const sourcesToRemove = Object.keys(map.getStyle()?.sources || {}).filter((id) => id.startsWith('journey-route-'));
    sourcesToRemove.forEach((id) => {
      if (map.getSource(id)) map.removeSource(id);
    });

    if (figurePaths.length === 0) return;

    // 为每位诗人绘制路线和节点
    figurePaths.forEach((pathData) => {
      const { figureId, figureName, color, points } = pathData;
      if (points.length < 2) return;

      // 路线：白色底线 + 诗人颜色虚线（双层增强对比度）
      const routeId = `journey-route-${figureId}`;
      const routeBaseId = `journey-route-base-${figureId}`;
      const routeGeoJSON = {
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates: points.map((p) => [p.lon, p.lat]),
        },
      };

      // 第一层：白色粗底（让任何颜色的线都在地图上醒目）
      map.addSource(routeBaseId, { type: 'geojson', data: routeGeoJSON as unknown as GeoJSON.Feature });
      map.addLayer({
        id: routeBaseId,
        type: 'line',
        source: routeBaseId,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#ffffff',
          'line-opacity': 0.85,
          'line-width': 5,
        },
      });

      // 第二层：诗人颜色的虚线（叠在白底上，颜色鲜明）
      map.addSource(routeId, { type: 'geojson', data: routeGeoJSON as unknown as GeoJSON.Feature });
      map.addLayer({
        id: routeId,
        type: 'line',
        source: routeId,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': color,
          'line-opacity': 1,
          'line-width': 3,
          'line-dasharray': [4, 2],
        },
      });

      // 节点标记（每个事件一个圆点，带序号 + 年份标签）
      // 同一地点的多个节点，标签依次向上错开，避免文字互相压住
      const coordSeen = new Map<string, number>();
      points.forEach((pt, i) => {
        const isFirst = i === 0;
        const isLast = i === points.length - 1;
        const key = `${figureId}-${pt.year}`;
        const seq = i + 1; // 序号从1开始
        const baseSize = nodeSize(isFirst || isLast ? 28 : 22);
        const coordKey = `${pt.lon.toFixed(2)}-${pt.lat.toFixed(2)}`;
        const stackIndex = coordSeen.get(coordKey) ?? 0;
        coordSeen.set(coordKey, stackIndex + 1);
        const baseOffset = -22 - stackIndex * 22;

        // 节点圆点：显示序号
        const el = document.createElement('button');
        el.style.cssText = `
          width: ${baseSize}px;
          height: ${baseSize}px;
          border-radius: 50%;
          background: ${color};
          border: 2.5px solid white;
          box-shadow: 0 0 0 2px ${color}55, 0 2px 6px rgba(0,0,0,0.4);
          color: white; font-weight: bold; font-size: ${labelSize(11)}px;
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          padding: 0; transition: width .18s, height .18s, border-width .18s, box-shadow .18s;
        `;
        el.textContent = String(seq);
        el.title = `${figureName} 第${seq}站 · ${pt.year}年 · ${pt.location}`;
        el.addEventListener('click', () => onNodeClickRef.current?.(figureId, pt.year));

        const marker = new maplibregl.Marker({ element: el })
          .setLngLat([pt.lon, pt.lat])
          .addTo(map);
        pathMarkersRef.current.push(marker);

        // 年份+地点标签（每个节点都显示，方便看顺序和位置）
        const labelEl = document.createElement('div');
        labelEl.style.cssText = `
          background: rgba(253, 250, 243, 0.92);
          color: #292524;
          padding: 1px 5px; border-radius: 2px;
          font-family: ${MAP_FONT}; font-size: ${labelSize(12)}px; font-weight: 500;
          border-left: 2px solid ${color};
          box-shadow: 0 1px 2px rgba(0,0,0,0.12);
          pointer-events: none; white-space: nowrap;
        `;
        labelEl.textContent = `${seq}.${pt.year} ${pt.location}${isFirst ? '·起' : isLast ? '·终' : ''}`;
        const labelMarker = new maplibregl.Marker({ element: labelEl })
          .setLngLat([pt.lon, pt.lat])
          .setOffset([0, baseOffset])
          .addTo(map);
        pathMarkersRef.current.push(labelMarker);
        zoomScaleElsRef.current.set(`path-${figureId}-${pt.year}`, { el: labelEl, base: 12 });
        pathNodesRef.current.set(key, {
          key,
          color,
          isEndpoint: isFirst || isLast,
          nodeEl: el,
          labelEl,
          labelMarker,
          baseFont: labelSize(12),
          baseOffset,
        });
      });
    });

    // 交集标记：相邻交集合并成一个小金点，避免几十个图标糊住地图
    type InterGroup = { lon: number; lat: number; count: number; inter: (typeof intersections)[number] };
    const groups = new Map<string, InterGroup>();
    intersections.forEach((inter) => {
      const lon = (inter.eventA.lon + inter.eventB.lon) / 2;
      const lat = (inter.eventA.lat + inter.eventB.lat) / 2;
      const key = `${Math.round(lon / 1.5)}-${Math.round(lat / 1.5)}`;
      const hit = groups.get(key);
      if (hit) hit.count += 1;
      else groups.set(key, { lon, lat, count: 1, inter });
    });
    const interList = [...groups.values()].sort((a, b) => b.count - a.count).slice(0, 12);

    interList.forEach(({ lon, lat, count, inter }) => {
      const el = document.createElement('div');
      el.style.cssText = `
        font-size: 13px; line-height: 1; cursor: pointer;
        color: #b45309; text-shadow: 0 0 3px #fbf7ee, 0 0 3px #fbf7ee;
        z-index: 10; pointer-events: auto;
        font-family: ${MAP_FONT}; font-weight: 600;
      `;
      el.textContent = count > 1 ? `⚡${count}` : '⚡';
      el.title = `${inter.figureA.name}(${inter.eventA.year}年) 与 ${inter.figureB.name}(${inter.eventB.year}年) 在${inter.eventA.location}附近相遇${count > 1 ? `，这一带共 ${count} 处交集` : ''}`;
      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([lon, lat])
        .addTo(map);
      pathMarkersRef.current.push(marker);
    });

    // 同屏标签互相遮挡时，优先保留端点标签、序号靠前的标签，其余暂时隐藏
    const resolveLabelCollisions = () => {
      if (map.getZoom() < 5) return;
      const items = [...pathNodesRef.current.values()]
        .map((rec) => ({ rec, rect: rec.labelEl.getBoundingClientRect() }))
        .filter((it) => it.rect.width > 0 && it.rect.height > 0)
        .sort((a, b) => {
          const d = Number(b.rec.isEndpoint) - Number(a.rec.isEndpoint);
          return d !== 0 ? d : a.rec.key.localeCompare(b.rec.key);
        });
      const taken: DOMRect[] = [];
      items.forEach(({ rec, rect }) => {
        const hit = taken.some(
          (t) =>
            !(
              rect.right + 1 < t.left ||
              rect.left - 1 > t.right ||
              rect.bottom + 1 < t.top ||
              rect.top - 1 > t.bottom
            )
        );
        rec.labelEl.style.visibility = hit ? 'hidden' : '';
        if (!hit) taken.push(rect);
      });
    };
    collisionResolverRef.current = resolveLabelCollisions;

    // 自动适应所有路径范围
    const allPoints = figurePaths.flatMap((p) => p.points);
    if (allPoints.length > 0) {
      const lngs = allPoints.map((p) => p.lon);
      const lats = allPoints.map((p) => p.lat);
      const bounds: [[number, number], [number, number]] = [
        [Math.min(...lngs) - 2, Math.min(...lats) - 2],
        [Math.max(...lngs) + 2, Math.max(...lats) + 2],
      ];
      map.fitBounds(bounds, { padding: 80, duration: 1000 });
    }
    // 新建标签后立即套用缩放可见性规则
    map.fire('zoom');
    window.setTimeout(() => collisionResolverRef.current?.(), 1200);
  }, [figurePaths, intersections, mapReady, loaded]);

  // 激活态：仅更新节点样式，不重建任何标记（播放 / 拖动年份时保持流畅）
  useEffect(() => {
    if (!loaded) return;
    const activeKeys = new Set<string>();
    if (activeNodeKey) activeKeys.add(activeNodeKey);
    activeEventKeys?.forEach((k) => activeKeys.add(k));

    pathNodesRef.current.forEach((rec, key) => {
      const active = activeKeys.has(key);
      const size = nodeSize(active ? 32 : rec.isEndpoint ? 28 : 22);
      const { nodeEl, labelEl, labelMarker } = rec;
      nodeEl.style.width = `${size}px`;
      nodeEl.style.height = `${size}px`;
      nodeEl.style.borderWidth = active ? '4px' : '2.5px';
      nodeEl.style.fontSize = active ? '10px' : '8px';
      nodeEl.style.boxShadow = active
        ? `0 0 0 6px ${rec.color}55, 0 2px 6px rgba(0,0,0,0.4)`
        : `0 0 0 2px ${rec.color}55, 0 2px 6px rgba(0,0,0,0.4)`;
      nodeEl.style.zIndex = active ? '20' : '';
      labelEl.style.background = active ? rec.color : 'rgba(253, 250, 243, 0.92)';
      labelEl.style.color = active ? '#fff' : '#292524';
      labelEl.style.fontWeight = active ? '600' : '500';
    });
  }, [activeNodeKey, activeEventKeys, loaded, figurePaths]);

  // 三国城池 / 关隘标记
  useEffect(() => {
    const maplibregl = maplibreMod;
    if (!mapReady || !mapRef.current || !loaded || !maplibregl) return;
    const map = mapRef.current;

    // 重建前清掉旧的缩放注册与标记
    cityMarkersRef.current.forEach((m) => m.remove());
    cityMarkersRef.current = [];
    [...zoomScaleElsRef.current.keys()].filter((k) => k.startsWith('city-')).forEach((k) => zoomScaleElsRef.current.delete(k));

    SANGUO_CITIES_GEO.forEach((city) => {
      const el = document.createElement('div');
      el.style.cssText = city.pass
        ? `width: 10px; height: 10px; border-radius: 1px; transform: rotate(45deg);
           background: #b45309; border: 1.5px solid white;
           box-shadow: 0 1px 3px rgba(0,0,0,0.3);`
        : `width: 9px; height: 9px; border-radius: 50%;
           background: #92400e; border: 1.5px solid white;
           box-shadow: 0 1px 3px rgba(0,0,0,0.3);`;
      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([city.lon, city.lat])
        .addTo(map);
      cityMarkersRef.current.push(marker);

      // 城池名标签
      const labelEl = document.createElement('div');
      labelEl.style.cssText = `
        color: ${city.pass ? '#7c2d12' : '#3f3a34'}; font-size: ${labelSize(13)}px; font-weight: 500; font-family: ${MAP_FONT}; opacity: 0.9;
        text-shadow: 0 0 3px #fbf7ee, 0 0 3px #fbf7ee, 0 0 3px #fbf7ee;
        pointer-events: none; transform: translate(7px, -3px);
        white-space: nowrap;
      `;
      labelEl.textContent = city.name;
      const labelMarker = new maplibregl.Marker({ element: labelEl })
        .setLngLat([city.lon, city.lat])
        .addTo(map);
      cityMarkersRef.current.push(labelMarker);
      zoomScaleElsRef.current.set(`city-${city.name}`, { el: labelEl, base: labelSize(13) });
    });
  }, [mapReady, loaded]);

  // 轨迹模式下只显示所选人物的路线：隐藏城池 / 关隘的标记与名称
  useEffect(() => {
    const inPathMode = figurePaths.length > 0;
    cityMarkersRef.current.forEach((m) => {
      const el = m.getElement();
      if (el) el.style.display = inPathMode ? 'none' : '';
    });
  }, [figurePaths.length, mapReady, loaded]);

  // 战役旗帜标记
  useEffect(() => {
    const maplibregl = maplibreMod;
    if (!mapReady || !mapRef.current || !loaded || !maplibregl) return;
    const map = mapRef.current;

    // 清除旧旗帜
    battleMarkersRef.current.forEach((m) => m.remove());
    battleMarkersRef.current = [];
    [...zoomScaleElsRef.current.keys()].filter((k) => k.startsWith('battle-')).forEach((k) => zoomScaleElsRef.current.delete(k));

    // 轨迹模式只看所选人物的路线，旗帜一并收起
    if (!showBattles || figurePaths.length > 0) return;

    // 只显示「当前年份 ±15 年」内的战役（正在查看的战役始终保留），
    // 避免 12 面旗帜在全国视野下堆在一起遮住地图和城池
    const visibleBattles = BATTLES.filter(
      (battle) =>
        battle.id === activeBattleId ||
        nearYear == null ||
        Math.abs(battle.year - nearYear) <= BATTLE_WINDOW
    );

    visibleBattles.forEach((battle) => {
      const isActive = activeBattleId === battle.id;
      const baseFont = labelSize(isActive ? 17 : 14);
      const el = document.createElement('button');
      el.style.cssText = `
        display: flex; align-items: center; gap: 2px; cursor: pointer;
        background: ${isActive ? 'rgba(220,38,38,0.95)' : 'rgba(30,41,59,0.9)'};
        color: #fde68a; padding: 2px 8px 2px 5px; border-radius: 3px;
        font-family: ${MAP_FONT}; font-size: ${baseFont}px; font-weight: 500;
        border: 1px solid #f59e0b; box-shadow: 0 2px 5px rgba(0,0,0,0.4);
        line-height: 1.4; white-space: nowrap;
      `;
      el.innerHTML = `&#9873;<span style="color:#fff">${battle.name}</span>`;
      el.title = `${battle.name} · ${battle.year}年 · ${battle.location}（点击查看详情）`;
      el.addEventListener('click', () => onBattleClickRef.current?.(battle.id));
      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([battle.lon, battle.lat])
        .setOffset([0, -16])
        .addTo(map);
      battleMarkersRef.current.push(marker);
      zoomScaleElsRef.current.set(`battle-${battle.id}`, { el, base: baseFont });
    });
  }, [showBattles, activeBattleId, nearYear, mapReady, loaded, figurePaths.length]);

  // 省级行政区名称标签：切换「简洁 / 行政区」只显隐标签，不再重建整张地图
  useEffect(() => {
    const maplibregl = maplibreMod;
    if (!mapReady || !mapRef.current || !loaded || !maplibregl) return;
    const map = mapRef.current;

    if (provinceLabelsRef.current.length === 0 && provinceFeaturesRef.current.length > 0) {
      provinceFeaturesRef.current.forEach((feature: any) => {
        const center = feature?.properties?.center || feature?.properties?.centroid;
        if (!center) return;
        const el = document.createElement('div');
        el.className = 'province-label';
        el.textContent = (feature?.properties?.name || '').replace(/(维吾尔|壮族|回族)?自治区|特别行政区|省|市/g, '');
        Object.assign(el.style, {
          color: '#7d6536',
          font: `500 ${labelSize(24)}px "Kaiti SC", STKaiti, KaiTi, serif`,
          letterSpacing: '1px',
          pointerEvents: 'none',
          opacity: '0.72',
        });
        const marker = new maplibregl.Marker({ element: el })
          .setLngLat(center as [number, number])
          .addTo(map);
        provinceLabelsRef.current.push({ el, marker });
      });
    }

    const visible = displayMode === 'detailed';
    provinceLabelsRef.current.forEach(({ el }) => {
      el.style.display = visible ? '' : 'none';
    });
  }, [displayMode, mapReady, loaded]);

  // 暴露给外部用于卡片定位（通过 map.project）
  useEffect(() => {
    if (!mapReady || !mapRef.current) return;
    const map = mapRef.current;
    const container = containerRef.current;
    if (container) {
      (container as unknown as { _maplibreMap?: any })._maplibreMap = map;
    }
    if (hostElement) {
      (hostElement as unknown as { _maplibreMap?: any })._maplibreMap = map;
    }
  }, [mapReady, hostElement]);

  /** 回到全图视角 */
  const handleResetView = () => {
    const map = mapRef.current;
    if (!map) return;
    map.flyTo({ center: [105, 34], zoom: 2.8, pitch: 0, bearing: 0, duration: 800 });
  };

  return (
    <div className="relative w-full h-full" style={{ aspectRatio: '1000 / 720', minHeight: '400px' }}>
      <div ref={containerRef} className="w-full h-full" />

      {!loaded && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-[#f6efdd]">
          {loadError ? (
            <div
              className="px-4 text-sm text-red-700 text-center leading-relaxed"
              style={{ fontFamily: 'var(--font-serif-sc), serif' }}
            >
              {loadError}
            </div>
          ) : (
            <>
              <div className="w-9 h-9 rounded-full border-2 border-amber-700/30 border-t-amber-700 animate-spin" />
              <div
                className="text-sm text-stone-600 tracking-wide"
                style={{ fontFamily: 'var(--font-serif-sc), serif' }}
              >
                正在铺开九州舆图…
              </div>
            </>
          )}
        </div>
      )}

      {loaded && (
        <button
          onClick={handleResetView}
          className="absolute bottom-4 right-4 z-10 px-2.5 py-1.5 rounded-md bg-white/95 border border-stone-300 text-xs font-medium text-stone-700 shadow-sm hover:bg-stone-50 hover:text-stone-900 transition-colors"
          title="回到全图视角"
        >
          ⤢ 全图
        </button>
      )}
    </div>
  );
}

/** 工具：导出 map 实例的获取方法（供 FigureCardOverlay 使用） */
export function getMapFromContainer(container: HTMLElement | null): any {
  return (container as unknown as { _maplibreMap?: any })?._maplibreMap || null;
}
