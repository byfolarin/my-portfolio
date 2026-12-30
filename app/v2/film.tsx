"use client";

import { useEffect, useRef } from "react";

// The moving picture in V2's hero: a long-exposure crowd in colour — lamps
// smeared red and orange at three depths, teal figures passing the lens, grain.
// Drawn in WebGL so it costs no download; swap for a real <video> later.

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision highp float;
uniform vec2 r;
uniform float t;

float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.07+vec2(1.7,9.2);a*=.5;}return v;}

vec3 tint(float k,float near){
  if(near>.5){
    if(k<.5) return vec3(.36,.8,.74);
    if(k<.75) return vec3(.7,.97,.88);
    return vec3(1.,.36,.2);
  }
  if(k<.42) return vec3(1.,.22,.1);
  if(k<.68) return vec3(1.,.45,.24);
  if(k<.86) return vec3(.9,.1,.09);
  return vec3(.32,.6,.95);
}

// one depth of the crowd: soft blobs stretched along the way they move
vec3 layer(vec2 q,float t,vec2 cell,vec2 size,float speed,float density,float near){
  vec2 m=vec2(q.x+t*speed,q.y);
  vec2 id=floor(m/cell);
  vec3 c=vec3(0.);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 k=id+vec2(i,j)+near*17.;
    float on=step(1.-density,h(k+.7));
    vec2 ctr=(k-near*17.+vec2(h(k),h(k+3.3)))*cell;
    vec2 d=(m-ctr)/(size*vec2(.6+.8*h(k+5.),.6+.8*h(k+9.)));
    float b=exp(-dot(d,d)*1.4);
    c+=tint(h(k+1.9),near)*b*on*(.45+.65*h(k+7.));
  }
  return c;
}

void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 p=vec2(uv.x*r.x/r.y,uv.y);
  // the crowd bobs a little, like a hand-held camera
  p+=vec2(sin(t*.21)*.01,sin(t*.37)*.008);

  vec3 far=layer(p,t,vec2(.16,.07),vec2(.07,.016),.035,.55,0.);
  vec3 mid=layer(p+vec2(3.1,.03),t,vec2(.3,.13),vec2(.15,.035),.09,.5,0.);
  vec3 near=layer(p+vec2(7.4,.0),t,vec2(.9,.55),vec2(.5,.2),.22,.45,1.);

  float haze=fbm(vec2(p.x*1.2+t*.03,p.y*2.6));
  vec3 col=vec3(.06,.025,.035)+vec3(.3,.04,.05)*smoothstep(.4,.8,haze)*.7;
  col+=far*.55+mid*.9;
  // the near layer covers what's behind it, like someone walking past the lens
  float cover=clamp(dot(near,vec3(.45)),0.,1.);
  col=mix(col,near*1.05,smoothstep(.08,.5,cover));
  col*=.7+.6*fbm(p*vec2(8.,20.)+vec2(t*.25,0.));

  // grain, lifted blacks, soft vignette
  float g=h(gl_FragCoord.xy+fract(t*7.)*100.)-.5;
  col+=g*.1;
  col=col*.93+.02;
  col*=1.-.22*pow(length(uv-.5)*1.25,2.);
  gl_FragColor=vec4(col,1.);
}`;

export default function Film({ playing }: { playing: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    const shader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "r");
    const uT = gl.getUniformLocation(prog, "t");

    // Drawn a little under screen resolution: it's a soft, grainy picture.
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2) * 0.6;
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const start = performance.now() - 6000;
    const draw = (now: number) => {
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (playing && !still && !document.hidden) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const onVisible = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [playing]);

  return <canvas ref={ref} className="v2-film" aria-hidden />;
}
