import { useState } from 'react';
import '../index.css';
import './Pages.css';
import imgCubeConnection from '../assets/cube-connection-ss.jpg';
import imgCatnipAndCoffee from '../assets/catnip-and-coffee-ss.jpg';
import imgAllYouCanDoIsChange from '../assets/all-you-can-do-is-change-ss.jpg';
import imgPuppyCatPatrol from '../assets/puppycat-patrol-ss.jpg';
import imgEndlesslyAsync from '../assets/endlessly-async-ss.jpg';
import imgPlayablePostcard from '../assets/playable-postcard-ss.jpg';
import imgLowPolyPuppyCat from '../assets/low-poly-puppycat-ss.jpg';
import imgBlockyWorld from '../assets/blocky-world-ss.jpg';
import imgPuppyCatPlanet from '../assets/puppycat-planet-ss.jpg';

function GamesAndInteractiveArt() {
  return (
    <>
        {/* PUPPYCAT PLANET */}
        <div className="project-block">
            <h1 className="title"><a href="https://ryeno-beetle.github.io/CSE160/asgn5/planet.html">PuppyCat Planet</a></h1>
            <img src={imgPuppyCatPlanet} alt="There is a blue, watery glowing planet floating in space, small yellow, boue, and pink stars glowing in the dark sky. There is a small white creature on the surface of the planet, illuminated by big glowing stars under the surface of the water. Gentle stylized waves are shown on the water like little outlines of blobs joining together. There are a few glowing diamonds off to the upper left. The small creature has big angry eyebrows, a pink collar with a yellow bell, and brown ears, hands, and feet. He's alone on this little planet."></img>
            <p>Final project for CSE160 Intro to Computer Graphics, coded in ThreeJS.</p>
            <p>This is a little interactive art piece where the viewer can use WASD or small buttons on screen to control PuppyCat (the creature at the top of the planet). </p>
            <p>I constructed the planet from icosahedrons, and wrote an animated shader using noise to create stylized waves on the outer water layer. Then, I made a 3D star shape with a glow shader to make the underwater stars. The crystals were made similarly, and I wrote code to control their orbit around the planet. I also modeled and animated PuppyCat in Blender, and implemented his movement and animations, as well as the planet and background's rotation to match. </p>
        </div>

        {/* BLOCKY WORLD */}
        <div className="project-block">
            <h1 className="title"><a href="https://ryeno-beetle.github.io/CSE160/asgn3/VirtualWorld.html">Blocky World</a> and <a href="https://ryeno-beetle.github.io/CSE160/asgn4/VirtualWorld.html">Lighting Implementation</a></h1>
            <img src={imgBlockyWorld} alt="The image consists of two side-by-side screenshots. The left one is of a small piece of land made of cubes, with a solid-color blue sky and big solid white cartoonish clouds behind it. A small white creature is shown mid-waddle, with angry eyebrows and a pink collar with a yellow bell. He has brown ears, hands, and feet. There is a small plus in the center of the image indicating a crosshair. The image on the right is of a similar world, but the lighting is smoother. There is a big pinkish-purple sphere and a large teal teapot rendered with smooth lighting, coming from a small yellow light floating above. The objects are also being intersected by a blue spotlight."></img>
            <p>A Project for CSE160 Intro to Computer Graphics, coded in WebGL.</p>
            <p>Implemented a camera, camera movement, and raytracing for block placement/deletion! For the lighting implementation, I wrote shaders to implement phong shading.</p>
        </div>

        {/* LOW POLY PUPPYCAT */}
        <div className="project-block">
            <a href="https://ryeno-beetle.github.io/LowPolyPuppyCat/" target="_blank" rel="noopener noreferrer">
                <h1 className="title">Low-Poly PuppyCat</h1>
                <p>[can be poked on github pages]</p>
            </a>
            <img src={imgLowPolyPuppyCat} alt="Framed at the top center against a perriwinkle background is a blocky creature in the middle of a waddle-like step. He has a white gumdrop-shaped head and angry eyebrows with brown round ears. His body is the shape of an upside-down gum drop, and his short limbs have brown hands and feet at the ends. He has a light pink collar with a big yellow bell around his neck. Outside his frame, there is a golden-yellow background, with a light yellow panel beneat him. There is text displaying 'FPS: 2000', 'drag to rotate, shift click to poke!', 'rotation:' with two sliders styled like his collar for the x- and y-axis, 'animation:' with a pink on/off button, and 'joint control' with anything further cut out of the image."></img>
            <p>A Project for CSE160 Intro to Computer Graphics, coded in WebGL.</p>
            <p>I learned to render shapes and wrote my own keyframe-based animation system! He was a winner in the class showcase and now resides in the "hall of fame" :]</p>
        </div>

        {/* PLAYABLE POSTCARD */}
        <div className="project-block">
            <a href="https://ryeno-beetle.github.io/CMPM120-PlayablePostcard/" target="_blank" rel="noopener noreferrer">
                <h1 className="title">Playable Postcard</h1>
                <p>[can be played on github pages]</p>
            </a>
            <img src={imgPlayablePostcard} alt="A soft, scribbly drawn apartment shown from the living room. The walls are a soft yellow, and the carpet is a desaturated purple. There is a couch going off screen to the right, and a small table next to it in the right third of the image. A big bright blue TV sits on top of the table. On the floor on the left third of the image there is a light brown cardboard box. A sliver of a balcony door is shown on the left with blurry foliage outside. Further back on the left half of the image, past a wall behind the couch, there is a dining room with a table and chairs, and cupbords behind. There is a window next to the table, through which there is more blurry foliage."></img>
            <p><i>Spring finals are done and it's time to move out! But you need to finish packing...</i></p>
            <p>A final game made for CMPM120 with a partner, as a gift to our roommates.</p>
        </div>

        {/* ENDLESSLY ASYNC */}
        <div className="project-block">
            <a href="https://ryeno-beetle.github.io/CMPM120-EndlessRunner/" target="_blank" rel="noopener noreferrer">
                <h1 className="title">Endlessly Async</h1>
                <p>[can be played on github pages]</p>
            </a>
            <img src={imgEndlesslyAsync} alt="A bright neon room, with bright pruple/blue walls and bright pink floor, shown from the side. There are windows on the wall alternating between bright and dark outdoors. There is a small shadow figure running along the floor at the bottom of the image, and there is a bed in front of them is being erased in vertical strips of increasing density the closer it gets to them. The figure chases a small ghost with rabbit ears and a rabbit tail. The space underneath the floorboards is shown, and is dark, with little bright creatures, eyes, and spiderwebs. The space above the ceiling is also shown similarly. At the bottom of the screen there is text overlayed for speed (with a progress bar), energy (also with a progress bar), and time (with a number next to it)."></img>
            <p><i>You've fallen out of sync. Things might disappear from sight, but they are still there.</i></p>
            <p>An endless runner made for CMPM120. </p>
            <p>I've been doing a lot of reading on queer theory and queer games, and so I really wanted to try and 'queer' the endless runner form by disrupting the norms surrounding it. Usually in endless runners, the obstacles disappear after leaving the screen, and so instead I experimented with having them (visually) disappear before the player actually gets to them. This also let me connect ideas of queer/crip time - the player is cast 'out of sync', or out of normative time, made to feel behind and anxious to catch up, but never quite being able to, a feeling many queer/disabled people grapple with.</p>
        </div>

        {/* PUPPYCAT PATROL */}
        <div className="project-block">
            <a href="https://ryeno-beetle.github.io/CMPM120-PuppyCatPatrol/" target="_blank" rel="noopener noreferrer">
                <h1 className="title">PuppyCat Patrol</h1>
                <p>[can be played on github pages]</p>
            </a>
            <img src={imgPuppyCatPatrol} alt="There are small flailing creatures floating through space. The creatures are white with small brown ears, big angry eyebrows, and a wide open mouth. The background is dark with messily-drawn stars. At the bottom right of the image, there is a small orange fish. There is a pink bar accross the top of the screen showing '120' on the left and '20' on the right."></img>
            <p>A re-make of Rocket Patrol for CMPM120. Throw fish into PuppyCat's mouth!</p>
            <p>(use mouse instead of arrow keys)</p>
        </div>

        {/* ALL YOU CAN DO IS CHANGE */}
        <div className="project-block">
            <a href="https://ryeno-beetle.itch.io/all-you-can-do-is-change" target="_blank" rel="noopener noreferrer">
                <h1 className="title">All You Can Do Is Change</h1>
                <p>[can be found on itch.io]</p>
            </a>
            <img src={imgAllYouCanDoIsChange} alt="A person made of scribbles sits in the center of the image on a bed in a large room. There are various household objects like a chair, potted plant, and cat plush floating around them in the air. there is a slightly transparent white thought bubble above their head with the text 'all you can do is change'."></img>
            <p>Take a walk with your thoughts; move words around. Everything changes and all you can do is change.</p>
            <p>A submission for <a href="https://www.gamepoems.com/">Game Poems Issue #1</a>, made with four friends.</p>
        </div>

        {/* CUBE CONNECTION */}
        <div className="project-block">
            <a href="https://bagelcatzip.itch.io/cube-connection" target="_blank" rel="noopener noreferrer">
                <h1 className="title">Cube Connection</h1>
                <p>[can be found on itch.io]</p>
            </a>
            <img src={imgCubeConnection} alt="Three squares with little dot eyes stand on thin legs in the bottom left. Two of them are stuck together, standing on top of the third. There is a tall ledge in front of them towards the right of the screen, with a green flag on top, further to the right. On the wall in the background, there are icons showing that pressing the 'E' key will connect two cubes, and pressing the 'Q' key disconnects two cubes."></img>
            <p>Connecting with your friends taken literally! (play as little cube creatures, and stick to the other cubes to solve puzzles)</p>
        </div>

        {/* CATNIP AND COFFEE */}
        <div className="project-block">
            <a href="https://ryeno-beetle.itch.io/catnip-and-coffee" target="_blank" rel="noopener noreferrer">
                <h1 className="title">Catnip & Coffee</h1>
                <p>[can be found on itch.io]</p>
            </a>
            <img src={imgCatnipAndCoffee} alt="pixel art of a small cat cafe. There are dark brown wood floors with purple carpets, lighter purple walls, and a yellow welcome mat with paw prints. There is some wooden furniture and a bar with a wooden countertop, with an orange cat sleeping in a bed on top. There is another grey cat sitting in front of the bar towards the right. Behind the bar, there are three cat bowls on the floor, a wall-mounted bookshelf above them, and a menu with squiggles for words. Further to the right, there is a shelf with a watering can and bag of cat food, which stand out. All the way to the left, there are three potted plants, two in front of a small window and one on a table. There is also a black woman with red hair in two afro puffs, wearing a light pink long-sleeve and a dark pinkish-brown skirt with brown shoes. In the bottom right corner of the screenshot, there is an open notebook overlayed with the cafe with a to-do list stating: 'water plants (0/3); fill food bowls (0/3)'. There is a small black cat sitting slightly in front of the notebook."></img>
            <p>This was the first game I made, in high school with two friends! </p>
        </div>

    </>
  );
}

export default GamesAndInteractiveArt;
