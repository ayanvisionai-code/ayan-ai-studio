import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Local version of the Message in Glass scene. The camera stays square at every breakpoint.
export function mountEnvelope(canvas: HTMLCanvasElement) {
  const gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  gl.setSize(Math.min(800, Math.ceil(canvas.clientWidth * devicePixelRatio)), Math.min(800, Math.ceil(canvas.clientWidth * devicePixelRatio)), false);
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-210, 210, 210, -210, 1, 1500);
  camera.position.z = 750;
  const mail = new T.Group();
  scene.add(mail, new T.HemisphereLight(0xffffff, 0x988eff, 1.45));
  function light(x: number, y: number, z: number, color: number, intensity: number) {
    const source = new T.DirectionalLight(color, intensity);
    source.position.set(x,y,z);
    scene.add(source);
  }
  light(-3, 5, 4, 0xfffaff, 2.2);
  light(4, 1, -1, 0xbb94ff, 3);
  light(-4, -1, -2, 0x65efff, 3);

  function part(geometry: T.BufferGeometry, color: string, x: number, y: number, z: number) {
    const mesh = new T.Mesh(geometry, new T.MeshStandardMaterial({color, metalness: .2, roughness: .26}));
    mesh.position.set(x,y,z);
    mail.add(mesh);
    return mesh;
  }
  function fold(points: number[][], color: string, z: number) {
    const shape = new T.Shape(points.map(([x,y]) => new T.Vector2(x,y)));
    shape.closePath();
    return part(new T.ExtrudeGeometry(shape, {
      depth: 8, bevelSize: 4, bevelThickness: 5, bevelSegments: 6
    }), color, 0, 0, z);
  }
  part(new RoundedBoxGeometry(310,202,30,6,15), "#4431ce", 0,-60,-26);
  fold([[-148,34],[-9,151],[9,151],[148,34],[0,-63]], "#5742e7",-32);
  part(new RoundedBoxGeometry(250,193,19,6,9), "#eefaff",0,19,0);
  [102,182,147,111].forEach((w,i) => {
    part(new RoundedBoxGeometry(w,i ? 8 : 14,5,4,2.5), i ? "#859bcb" : "#4835dc",w/2-99,79-i*24,11);
  });
  fold([[-151,33],[-144,33],[8,-59],[-146,-151],[-151,-144]], "#177cfa",21);
  fold([[151,33],[144,33],[-8,-59],[146,-151],[151,-144]], "#8641f8",21);
  fold([[-146,-147],[-8,-39],[8,-39],[146,-147],[142,-155],[-142,-155]], "#4145eb",39);
  const seal = part(new T.LatheGeometry([
    [0,-12],[40,-12],[45,-10],[48,-6],[48,6],[46,10],[42,12],[0,12]
  ].map(([x,y])=>new T.Vector2(x,y)),80), "#16e4cc",126,50,66);
  seal.rotation.x = Math.PI/2;
  part(new RoundedBoxGeometry(22,8,7,5,3), "#053567",116,46,80).rotation.z = -.76;
  part(new RoundedBoxGeometry(36,8,7,5,3), "#053567",134,51,80).rotation.z = .84;

  function render(x: number, y: number) {
    mail.rotation.set(-.16 + y*.26, -.36 + x*.45, .16);
    gl.render(scene,camera);
  }
  render(0,0);
  canvas.dataset.ready = "true";
  const move = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    render((e.clientX-rect.left)/rect.width-.5,(e.clientY-rect.top)/rect.height-.5);
  };
  const reset = () => render(0,0);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", reset);
  canvas.addEventListener("webglcontextrestored", reset);
  return () => {
    delete canvas.dataset.ready;
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", reset);
    canvas.removeEventListener("webglcontextrestored", reset);
    mail.children.forEach(mesh => {
      if (mesh instanceof T.Mesh) {
        mesh.material.dispose();
        mesh.geometry.dispose();
      }
    });
    gl.dispose();
  };
}
