import {BufferGeometry,Color,DoubleSide,Float32BufferAttribute,Group,Mesh,MeshBasicMaterial} from "three";

// A folded-paper court clerk perched above its call button. The wings share
// geometry and material; its seal, beak and folded body use a single mesh.
export function makeClerk(stage){
 const root=new Group(),ink=new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
 root.name="天庭书吏阿簿";root.position.set(.32,.715,.28);stage.add(root);
 function folded(faces){
   const vertices=[],colors=[];
   for(const [color,...points] of faces){const c=new Color(color);vertices.push(...points.flat());for(const _ of points)colors.push(c.r,c.g,c.b)}
   const g=new BufferGeometry();g.setAttribute("position",new Float32BufferAttribute(vertices,3));g.setAttribute("color",new Float32BufferAttribute(colors,3));return g;
 }
 const chest=[0,-.011,.017],back=[0,.014,-.018],left=[-.016,.007,0],right=[.016,.007,0],head=[0,.037,.012],tail=[0,.024,-.044];
 const body=folded([[0xffe5ae,chest,left,head],[0xe4ac67,chest,head,right],[0x9c6347,left,back,head],[0xffda88,right,head,back],
   [0xe3b47d,left,tail,back],[0xffefbe,right,back,tail],[0xaf5535,head,[.006,.03,.014],[0,.025,.035]],
   [0xb94735,chest,[-.007,-.024,.013],[.007,-.023,.013]]]);
 const wing=folded([[0xf9e9bf,[0,0,0],[-.049,.024,-.016],[-.017,.005,.014]],[0x94b8ab,[0,0,0],[-.012,.013,-.025],[-.049,.024,-.016]]]);
 const l=new Mesh(wing,ink),r=new Mesh(wing,ink);l.position.x=-.01;r.position.x=.01;r.scale.x=-1;root.add(new Mesh(body,ink),l,r);root.visible=false;
 return {tick(active,time,busy){
   root.visible=active;if(!active)return;
   const t=time*.001,z=Math.sin(t*(busy?9:2.4))*(busy ? .36 : .11);
   l.rotation.z=-z;r.rotation.z=z;root.position.y=.715+Math.sin(t*2)*.003;
 },dispose(){root.removeFromParent();body.dispose();wing.dispose();ink.dispose()}};
}
