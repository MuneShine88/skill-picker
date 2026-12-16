var e=`import { MapMarkerClustering } from "@/shared/ui/patterns/map-marker-clustering/MapMarkerClustering";
const PLACES = [
  { id: "book", name: "연남서점", x: 132, y: 64 },
  { id: "coffee", name: "골목커피", x: 146, y: 59 },
  { id: "flower", name: "봄꽃집", x: 163, y: 64 },
  { id: "bread", name: "온빵집", x: 178, y: 61 },
  { id: "craft", name: "작은공방", x: 133, y: 81 },
  { id: "tea", name: "연남찻집", x: 148, y: 78 },
  { id: "paper", name: "종이상점", x: 164, y: 81 },
  { id: "plate", name: "그릇가게", x: 180, y: 79 },
];

export function MapMarkerClusteringDemo() {
  return (
    <MapMarkerClustering
      places={PLACES}
      label="연남동 매장"
      overviewLabel="전체 지도"
      countLabel={(count, expanded) => (expanded ? "개별 매장 " : "매장 ") + count + "곳"}
    />
  );
}
`;export{e as default};