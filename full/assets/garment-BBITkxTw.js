function e(e){e.normalScale?.setScalar(1),e.color.setRGB(.405,.41,.43),e.roughness=1,`specularIntensity`in e&&(e.specularIntensity=.15);let t=e.userData.snow={value:1};e.onBeforeCompile=e=>{e.uniforms.uSnow=t,e.vertexShader=`varying vec3 vRP, vRN;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vRP = position; vRN = normal;`),e.fragmentShader=`varying vec3 vRP, vRN; uniform float uSnow; float lie=0.;
      float sh1(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
      float sn1(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(sh1(i),sh1(i+vec3(1,0,0)),f.x),mix(sh1(i+vec3(0,1,0)),sh1(i+vec3(1,1,0)),f.x),f.y),mix(mix(sh1(i+vec3(0,0,1)),sh1(i+vec3(1,0,1)),f.x),mix(sh1(i+vec3(0,1,1)),sh1(i+vec3(1,1,1)),f.x),f.y),f.z); }
    `+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      { vec2 q=vMapUv*${(2.34*830).toFixed(1)}; vec2 fw=fwidth(q); float near=1.-smoothstep(.25,.75,max(fw.x,fw.y)); vec2 s=sin(q*3.14159); diffuseColor.rgb*=1.+.10*near*s.x*s.y;
        float a=clamp(dot(texture2D(map,vMapUv).rgb,vec3(.333))/.72,.05,1.15); diffuseColor.rgb*=mix(vec3(.74,.67,.63)*(.3+.7*a),vec3(1.),a); /* the folds go deeper and browner */
        float w1=sn1(vRP*vec3(5.,3.2,5.)+3.), w2=sn1(vRP*21.+7.); diffuseColor.rgb*=mix(vec3(1.),vec3(.80,.76,.70),smoothstep(.35,.85,w1*.7+w2*.3)); /* washed and worn unevenly */
        diffuseColor.rgb*=mix(vec3(1.),vec3(.58,.52,.46),(1.-smoothstep(.02,.42,vRP.y))*(.45+.55*w2)); /* grey from the boards */ }
      if(!gl_FrontFacing) diffuseColor.rgb*=vec3(.42,.40,.40);
      else if(vRP.y>1.66){ float up=normalize(vRN).y, crown=smoothstep(1.668,1.735,vRP.y)*smoothstep(.15,.85,up);
        float n=.62*sn1(vRP*52.)+.26*sn1(vRP*130.)+.12*sn1(vRP*330.); lie=smoothstep(0.,.20,crown*.70-n)*uSnow; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.49,.60)*(.86+.28*sn1(vRP*520.)),lie*.94); }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      if(vRP.y>1.66){ float h=lie*.0022; vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float det=dot(sx,r1); normal=normalize(abs(det)*normal-sign(det)*(dFdx(h)*r1+dFdy(h)*r2)); }`)},e.customProgramCacheKey=()=>`cotton8`,e.needsUpdate=!0}var t=e=>e.meshes.find(e=>e.isSkinnedMesh).material.userData.snow;function n(e,t,n=0){for(let r of e.meshes)if(r.morphTargetInfluences){let e=r.morphTargetDictionary,i=r.morphTargetInfluences;i[e?.hold??0]=t,e?.grip!==void 0&&(i[e.grip]=n)}}export{n,t as r,e as t};