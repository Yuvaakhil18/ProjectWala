"use client";
import dynamic from "next/dynamic";
const Topology = dynamic(()=>import('@designcodeio/threeui/components/TopologyField').then(m=>m.TopologyField),{ssr:false});
const Data = dynamic(()=>import('@designcodeio/threeui/components/DataField').then(m=>m.DataField),{ssr:false});
const Clouds = dynamic(()=>import('@designcodeio/threeui/components/CloudField').then(m=>m.CloudField),{ssr:false});
export function StudioField({kind='topology'}:{kind?:'topology'|'data'|'clouds'}) {
 const Field=kind==='data'?Data:kind==='clouds'?Clouds:Topology;
 return <div className={`studio-field studio-field-${kind}`} aria-hidden="true"><Field mode="dark" hue={35} saturation={0.35} brightness={0.8}/></div>;
}
