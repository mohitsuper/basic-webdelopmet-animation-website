const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );



const geometry = new THREE.BoxGeometry( 1,1, 1,1,1 );


const material = new THREE.MeshBasicMaterial( {color:"red" },{WireframeGeometry:true}, );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );
// cube.scale.x=4;
// cube.scale.y=2;
cube.position.x = 0;
camera.position.z = 3;
let canvas = document.querySelector("canvas")
const renderer = new THREE.WebGLRenderer({canvas,WireframeGeometry:true,});
renderer.setSize( window.innerWidth, window.innerHeight );
// document.body.appendChild( renderer.domElement );
let clock = new THREE.Clock();
function animate() {
     window.requestAnimationFrame(animate)
     renderer.render( scene, camera );
    // renderer.render(animate)
    cube.rotation.x += clock.getElapsedTime()*0.001;
    cube.rotation.y += 0.1;
    // cube.rotation.z += 10;
}
animate()