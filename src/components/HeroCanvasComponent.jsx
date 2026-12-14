import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const HeroCanvasComponent = () => {
	const canvasRef = useRef(null);
	const scrollPositionRef = useRef(0);

	useEffect(() => {
		// console.log("Component mounted");

		// THE SCENE

		const scene = new THREE.Scene();
		scene.background = new THREE.Color(0x000000);
		scene.fog = new THREE.Fog(0x0f34f0, 1, 8);

		// Animate fog color from blue to magenta
		const fogAnimation = gsap.to(scene.fog.color, {
			r: 1, // Magenta (1, 0, 1)
			g: 0,
			b: 7,
			duration: 10,
			repeat: -1,
			yoyo: true,
			ease: "power1.inOut",
		});

		let lavaMesh;
		let active = true;
		let frameId;
		// LOAD MODEL
		const loader = new GLTFLoader();

		//model scale based on screenwidth
		const setModelScaleBasedOnWidth = () => {
			if (!lavaMesh) return;

			let scale = 1;
			const width = window.innerWidth;

			if (width < 768) {
				scale = 1;
			} else if (width < 1200) {
				scale = 1;
			} else if (width > 1200) {
				scale = 1.4;
			}

			lavaMesh.scale.set(scale, scale, scale);
		};

		const modelPath = import.meta.env.BASE_URL + "assets/untitled.glb";
		loader.load(modelPath, function (gltf) {
			if (!active) return;
			lavaMesh = gltf.scene;
			scene.add(lavaMesh);
			lavaMesh.position.set(0, 0, 0);
			setModelScaleBasedOnWidth();
		});

		const handleResize = () => {
			sizes.width = window.innerWidth;
			sizes.height = window.innerHeight;

			camera.aspect = sizes.width / sizes.height;
			camera.updateProjectionMatrix();
			renderer.setSize(sizes.width, sizes.height);

			setModelScaleBasedOnWidth();
		};
		window.addEventListener("resize", handleResize);

		// SIZE
		const sizes = {
			width: window.innerWidth,
			height: window.innerHeight,
		};

		// THE CAMERA
		const camera = new THREE.PerspectiveCamera(
			50,
			sizes.width / sizes.height,
			0.1,
			100
		);
		camera.position.z = 3;

		const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current });
		renderer.setSize(sizes.width, sizes.height);
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		renderer.render(scene, camera);

		// CONTROLS
		const controls = new OrbitControls(camera, renderer.domElement);
		controls.enableDamping = true;
		controls.enablePan = false;
		controls.enableZoom = false;
		controls.autoRotate = true;
		controls.autoRotateSpeed = 0.4;
		controls.enableRotate = true;

		// ANIMATE
		const loop = () => {
			controls.update();

			if (lavaMesh) {
				lavaMesh.rotation.x += 0.0011; // Rotate on x-axis
			}
			renderer.render(scene, camera);
			frameId = window.requestAnimationFrame(loop);
		};
		loop();

		// TIMELINE
		const tl = gsap.timeline({ defaults: { duration: 1 } });
		tl.fromTo(".title", { opacity: 0 }, { opacity: 1 });
		tl.fromTo(".text-box", { opacity: 0 }, { opacity: 1 });

		return () => {
			active = false;
			window.cancelAnimationFrame(frameId);
			window.removeEventListener("resize", handleResize);
			fogAnimation.kill();
			tl.kill();
			controls.dispose();
			scene.traverse((object) => {
				if (object.isMesh) {
					object.geometry.dispose();
					const materials = Array.isArray(object.material)
						? object.material
						: [object.material];
					materials.forEach((material) => material.dispose());
				}
			});
			renderer.dispose();
		};
	}, []);

	return (
		<>
			<canvas ref={canvasRef} className='webgl'></canvas>
		</>
	);
};

export default HeroCanvasComponent;
