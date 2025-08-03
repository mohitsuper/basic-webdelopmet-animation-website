import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
// import GUI from 'lil-gui'; 
























let scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
// const light = new THREE.DirectionalLight( 0xFFFFFF );
// scene.add( light );
let canvas = document.querySelector("canvas");

const renderer = new THREE.WebGLRenderer({canvas:canvas});
renderer.setSize( window.innerWidth, window.innerHeight );
window.addEventListener("resize",()=>{
  renderer.setSize(window.innerWidth,window.innerHeight);
  camera.aspect = window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
})


//crate lil-gui panal mertial and mesh setting?



document.body.appendChild( renderer.domElement );

const geometry = new THREE.BoxGeometry(1,1,1); 

// add studio lighting?

const material = new THREE.MeshStandardMaterial( { color: "red",wireframe:false,side:THREE.DoubleSide,roughness:0.9 ,metalness:0.5,flatShading:true,  } );
const cube = new THREE.Mesh( geometry, material);
scene.add( cube );

camera.position.z = 4;


const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

// Create the directional light
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(0, 10, 10);
scene.add(directionalLight);

// Create the point light
const pointLight = new THREE.PointLight(0xffffff, 1, 1000);
pointLight.position.set(10, 10, 100);
scene.add(pointLight);



//make a hard object cube?
const controls = new OrbitControls( camera, renderer.domElement );
controls.autoRotate = true;
controls.enableDamping =true;
// controls.autoRotateSpeed=100;
controls.zoomToCursor = true;
controls.dampingFactor ="0.5"

// const gui = new GUI();
// gui.add(material, 'color').onChange(() => {});

// const folder = gui.addFolder('Material Settings');
// folder.add(material, 'transparent').onChange(() => {});
// folder.add(material, 'opacity', 0, 1).onChange(() => {});

// gui.add(mesh.position, 'x', -10, 10).onChange(() => {
//   // Update the mesh position
// });
// gui.add(mesh.rotation, 'y', -Math.PI, Math.PI).onChange(() => {
//   // Update the mesh rotation
// });
// gui.add(mesh.scale, 'z', 0, 10).onChange(() => {
//   // Update the mesh scale
// });

// gui.addColor(material, 'color').onChange(() => {
//   // Update the material color
// });

// const myObject = {
//   myBoolean: true,
//   myFunction: function() {},
//   myString: 'lil-gui',
//   myNumber: 1,
// };

// gui.add(myObject, 'myBoolean'); // Checkbox
// gui.add(myObject, 'myFunction'); // Button
// gui.add(myObject, 'myString'); // Text Field
// gui.add(myObject, 'myNumber'); // Number Field

// // Add sliders to number fields by passing min and max
// gui.add(myObject, 'myNumber', 0, 1);
// gui.add(myObject, 'myNumber', 0, 100, 2); // snap to even numbers

// // Create dropdowns by passing an array or object of named values
// gui.add(myObject, 'myNumber', [0, 1, 2]);
// gui.add(myObject, 'myNumber', { Label1: 0, Label2: 1, Label3: 2 });

// // Chainable methods
// gui.add(myObject, 'myProperty')
//   .name('Custom Name')
//   .onChange(value => {
//     console.log(value);
//   });

// Create color pickers for multiple color formats
// const colorFormats = {
//   string: '#ffffff',
//   int: 0xffffff,
//   object: { r: 1, g: 1, b: 1 },
//   array: [1, 1, 1]
// };

// gui.addColor(colorFormats, 'string');

function animate() {
  // cube.rotation.y +=0.01;
	renderer.render( scene, camera);
	controls.update();
}
renderer.setAnimationLoop( animate );
