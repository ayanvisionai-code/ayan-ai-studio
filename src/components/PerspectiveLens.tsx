"use client";

import { useEffect, useRef } from "react";
import styles from "./StudioHero.module.css";

export default function PerspectiveLens() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let disposed = false;
    let visible = false;
    let release: (() => void) | undefined;
    let start: (() => void) | undefined;

    async function setup() {
      const T = await import("three");
      if (disposed || !canvas.getContext("webgl2", { alpha: true, antialias: true })) return;
      const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
      const camera = new T.PerspectiveCamera(32, 1, .1, 20);
      camera.position.z = 5.1;
      const scene = new T.Scene();
      const lens = new T.Group();
      scene.add(lens);

      // Revolve the profile of each part around the optical axis.
      function part(profile: number[][], surface: number, group = lens) {
        const geometry = new T.LatheGeometry(profile.map(([r,z]) => new T.Vector2(r,z)), 192);
        geometry.rotateX(Math.PI / 2);
        const material = new T.ShaderMaterial({
          side: T.DoubleSide,
          uniforms: { surface: { value: surface } },
          transparent: surface === 3,
          vertexShader: `
            varying vec3 pos, n, eye;
            void main() {
              pos = position;
              n = normalMatrix * normal;
              vec4 p = modelViewMatrix * vec4(position, 1.);
              eye = -p.xyz;
              gl_Position = projectionMatrix * p;
            }`,
          fragmentShader: `
            varying vec3 pos, n, eye;
            uniform float surface;
            float band(float x, float center, float width) {
              float d = (x-center)/width;
              return exp(-d*d);
            }
            void main() {
              vec3 normal = normalize(n);
              vec3 ray = reflect(-normalize(eye), normal);
              float r = length(pos.xy);
              float a = atan(pos.y,pos.x);
              vec3 aqua = vec3(.04,.87,1.);
              vec3 lilac = vec3(.61,.43,1.);
              vec3 tint = mix(aqua,lilac,.5+.5*cos(a+.45));
              float beam = ray.x*.65 + ray.y*.76;
              float shine = band(beam,.48,.07) + .5*band(beam,-.64,.14);
              float edge = 1.-abs(dot(normal,normalize(eye)));
              float alpha = 1.;
              vec3 col = vec3(.04,.055,.09);
              if (surface == 1.) {
                // Curved coated glass over a recessed aperture.
                float d = length(pos.xy + .085*ray.xy);
                float iris = smoothstep(.19,.31,d);
                float blades = .5+.5*cos(10.*(a+1.6*r));
                col += tint * iris * (.12+.09*blades+.42*band(d,.41,.08));
                col += tint*(.4*band(d,.26,.012)+.17*band(d,.53,.018));
                col += vec3(.16,.27,.57)*band(d,.67,.17);
                col += tint * (.32*band(r,.76,.026)+.58*band(r,.79,.009));
                col += .72*vec3(.75,.92,1.)*band(beam,.52,.10)*smoothstep(.06,.6,ray.y);
                col += .8*lilac*band(beam,-.53,.16)*smoothstep(.0,.6,-ray.y);
                col += vec3(.55,.85,1.) * band(length(ray.xy-vec2(.25,.52)),0.,.10);
              } else if (surface == 2.) {
                col = tint*(.8+.3*cos(a*3.)) + .3*shine;
              } else if (surface == 3.) {
                col = tint*.62 + shine*.66 + edge;
                alpha = .06 + .25*shine + .65*edge;
              } else {
                float light = .5+.5*sin(3.*a+ray.x);
                float gloss = .16*light + .55*shine + .25*edge;
                col += gloss*mix(tint,vec3(1.),.56);
                if (surface == 4.) col *= .4+.6*smoothstep(-.6,.36,sin(152.*a));
                if (surface == 5.) {
                  float ticks = abs(fract(a*19.09859+.5)-.5);
                  float major = step(.95,cos(12.*a));
                  float mark = (1.-smoothstep(.04,.12,ticks))*step(.936-.041*major,r)*step(r,.976);
                  col = .48*col + mark*mix(vec3(.56,.65,.78),tint,major);
                }
              }
              gl_FragColor = vec4(col,alpha);
            }`,
        });
        group.add(new T.Mesh(geometry, material));
      }

      const focus = new T.Group();
      const front = new T.Group();
      lens.add(focus, front);
      part([[.8,-.54],[.96,-.54],[1,-.5],[1,.23],[.97,.27],[.79,.27],[.8,-.54]],0);
      part([[1,-.42],[1.045,-.4],[1.045,-.13],[1,-.11]],4,focus);
      part([[1,-.085],[1.012,-.08],[1.012,-.061],[1,-.056]],2);
      part([[1,.055],[1.025,.08],[1.025,.25],[1,.279],[.975,.28]],0);
      part([[.985,.28],[.87,.28]],5,focus);
      part([[.87,.28],[.84,.25],[.80,.09]],0);
      for (let i=0;i<5;i++) {
        const r=.847-i*.009, z=.23-i*.028;
        part([[r,z],[r+.008,z+.004],[r+.008,z+.011],[r,z+.014]],0);
      }
      part(Array.from({length: 45},(_,i) => {
        const r=.807*i/44;
        return [r,.32-.37*r*r];
      }),1);
      part([[.97,.48],[.985,.50],[.985,.54],[.97,.55],[.958,.54],[.958,.49],[.97,.48]],0,front);
      part([[.97,.55],[.961,.551],[.952,.54]],2,front);
      part([[0,.56],[.5,.55],[.956,.515]],3,front);

      let x=0, y=0, frame=0, last=0, elapsed=0;
      function point(e: PointerEvent) {
        const rect = canvas.getBoundingClientRect();
        x = (e.clientX-rect.left)/rect.width-.5;
        y = (e.clientY-rect.top)/rect.height-.5;
      }
      function reset() { x=y=0; }
      function draw(now: number) {
        frame = requestAnimationFrame(draw);
        if (now-last < 32) return;
        elapsed += Math.min(50,now-last)/1000;
        last = now;
        lens.rotation.y += (-.55 + .56*x + .08*Math.sin(elapsed*.6) - lens.rotation.y)*.11;
        lens.rotation.x += (.29 + .42*y + .06*Math.cos(elapsed*.7) - lens.rotation.x)*.11;
        focus.rotation.z = .16*Math.sin(elapsed*.7) + lens.rotation.y;
        front.position.z = .07*Math.sin(elapsed*.9) + .2*Math.abs(lens.rotation.y+.55);
        renderer.render(scene,camera);
        if (!canvas.dataset.ready) canvas.dataset.ready = "true";
      }
      lens.rotation.set(.35,-.55,0);
      const resize = new ResizeObserver(() => {
        const size = Math.round(canvas.clientWidth*Math.min(devicePixelRatio, 2));
        renderer.setSize(size,size,false);
      });
      resize.observe(canvas);
      canvas.addEventListener("pointermove",point);
      canvas.addEventListener("pointerleave",reset);
      canvas.addEventListener("pointerup",reset);
      start = () => {
        cancelAnimationFrame(frame);
        if (visible && motion.matches && !document.hidden) frame=requestAnimationFrame(draw);
      };
      release = () => {
        cancelAnimationFrame(frame);
        resize.disconnect();
        canvas.removeEventListener("pointermove",point);
        canvas.removeEventListener("pointerleave",reset);
        canvas.removeEventListener("pointerup",reset);
        lens.traverse(obj => {
          if (obj instanceof T.Mesh) {
            obj.geometry.dispose();
            obj.material.dispose();
          }
        });
        renderer.dispose();
      };
      start();
    }
    let pending = false;
    function refresh() {
      if (!pending && visible && motion.matches) {
        pending = true;
        setup().catch(() => { delete canvas.dataset.ready; });
      }
      start?.();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible=entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    motion.addEventListener("change",refresh);
    document.addEventListener("visibilitychange",refresh);
    return () => {
      disposed=true;
      observer.disconnect();
      motion.removeEventListener("change",refresh);
      document.removeEventListener("visibilitychange",refresh);
      release?.();
    };
  }, []);
  return <canvas className={styles.model} ref={ref} />;
}
