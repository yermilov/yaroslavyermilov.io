import * as THREE from 'three';
import { G, SUN } from './common.js';
const depthMat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: `void main(){ vec4 p=vec4(position,1.);
  #ifdef USE_INSTANCING
  p=instanceMatrix*p;
  #endif
  gl_Position=projectionMatrix*viewMatrix*modelMatrix*p; }`, fragmentShader: 'void main(){ gl_FragColor=vec4(1.); }' });
// static sun shadow map over a box of the world
export function shadowMap(renderer, scene, id, a, b, W, H) {
  const c = new THREE.Vector3().addVectors(a, b).multiplyScalar(.5), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 10); cam.position.copy(c).addScaledVector(SUN, 200); cam.lookAt(c); cam.updateMatrixWorld(); const inv = cam.matrixWorld.clone().invert();
  const bb = new THREE.Box3(); for (let i = 0; i < 8; i++) bb.expandByPoint(new THREE.Vector3(i & 1 ? a.x : b.x, i & 2 ? a.y : b.y, i & 4 ? a.z : b.z).applyMatrix4(inv));
  cam.left = bb.min.x; cam.right = bb.max.x; cam.bottom = bb.min.y; cam.top = bb.max.y; cam.near = -bb.max.z - 60; cam.far = -bb.min.z + 1; cam.updateProjectionMatrix();
  const rt = new THREE.WebGLRenderTarget(W, H, { format: THREE.RedFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); rt.depthTexture = new THREE.DepthTexture(W, H, THREE.FloatType);
  scene.overrideMaterial = depthMat; renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, cam); renderer.setRenderTarget(null); scene.overrideMaterial = null;
  G['tSh' + id].value = rt.depthTexture; G['mSh' + id].value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse); G['pSh' + id].value.set(cam.right - cam.left, cam.top - cam.bottom, cam.far - cam.near, 0);
}
