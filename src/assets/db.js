import javascript from './js.png'
import typescript from './typescript.webp'
import html from './html.png'
import css from './css.png'
import python from './round8.webp'
import express from './express.webp'
import next from './next.webp'
import reactLogo from './react.webp'
import flask from './flask.webp'
import mongo from './mongodb.webp'
import sql from './pngegg.png'
import api from './api.webp'
import rust from './rust.webp'
import rocket from './rocket.webp'
import operativo from './operativo.webp'
import inmobiliaria from './inmobiliaria.webp'
import php from './php.webp'
import laravel from './laravel.webp'
import tauri from './tauri.webp'

export const jobs = [
  {
    id: 7,
    img: inmobiliaria,
    title:'Roots Inmobiliaria',
    type:'Full Stack dev',
    year:'2026',
    desc:'A real estate platform with a public property catalog and a private dashboard for properties, a lead pipeline and visit analytics. Includes testimonial moderation and granular roles and permissions, built with Laravel 12, React 19, TypeScript and MySQL.',
    tech:['Laravel', 'React', 'TypeScript', 'MySQL', 'Sanctum', 'Vite'],
    url:'https://rootsinmobiliaria.com.mx/',
    urlLabel:'Live site',
    github:'https://github.com/Artufelii/inmobiliaria_app'
  },
  {
    id: 6,
    img: operativo,
    title:'Operativo',
    type:'Full Stack dev',
    year:'2025',
    desc:'A Windows desktop app for a water utility that handles roughly 200 reports per day from intake to resolution, replacing the Excel sheets previously used for pending, attended and historical reports. It also covers employee and department management, search and report printing. Built with Tauri 2, Rust, React 19 and TypeScript, with JWT sessions and an admin-only settings screen. The unsigned portable demo runs on SQLite with fictional data; credentials are in LEEME.txt, and the public source is configured for MySQL.',
    tech:['Rust', 'Tauri', 'React', 'TypeScript', 'MySQL', 'SQLite', 'Diesel'],
    url:'/downloads/operativo-demo-win-x64.zip',
    urlLabel:'Download demo (Windows x64)',
    github:'https://github.com/Artufelii/operativo_app'
  },
  {
    id: 1,
    img:"https://res.cloudinary.com/fragmods/image/upload/v1680906064/censos_t7jvni.png",
    title:'Censos App',
    type:'Full Stack dev',
    year:'2022',
    desc:'A full-stack web application for business registration and census management in Coacalco City, Mexico, used to register roughly 3,500 businesses in the municipal census. Built with a Rust backend for reliable data processing and a React frontend for a smooth user experience.',
    tech:['Rust', 'Rocket', 'React', 'Typescript', 'MySQL'],
    url:'https://censos.arturoalvarez.website/',
    github:'https://github.com/Artufelii/censos-api'
  },
  {
    id: 2,
    img:"https://res.cloudinary.com/fragmods/image/upload/v1680652946/personal/elrincon_fvhsxx.png",
    title:'El Rincon',
    type:'Full Stack dev',
    year:'2022',
    desc:'A full-featured administrative system for a restaurant, providing an online menu and management tools. Built with Next.js for performance and MongoDB for flexible data management, using sockets for real-time communication with the database.',
    tech:['Next.js', 'MongoDB', 'Mongoose'],
    url:'https://elrincon.arturoalvarez.website/',
    github:'https://github.com/Artufelii/restaurante-web'
  },
  {
    id: 3,
    img:"https://res.cloudinary.com/fragmods/image/upload/v1680652950/personal/tuhogar_h5rrju.png",
    title:'Tu Hogar a Un Clic',
    type:'Full Stack dev',
    year:'2021',
    desc:'A real estate platform that helps customers find the best prices for properties. Features a contact form for direct client-company communication, built with React and a Node.js backend.',
    tech:['React', 'MongoDB', 'Node', 'Express'],
    url:'https://tuhogar.arturoalvarez.website/',
    github:'https://github.com/Artufelii/tuhogaraunclic'
  },
  {
    id: 4,
    img:"https://res.cloudinary.com/fragmods/image/upload/v1680652948/personal/farmaciajesus_ulxhlj.png",
    title:'Farmacia Jesus',
    type:'Full Stack dev',
    year:'2019',
    desc:'A web application for medicine price quotes and product availability inquiries. Combines a React frontend with a Python Flask API and MongoDB for seamless data management.',
    tech:['React', 'MongoDB', 'Python', 'Flask'],
    url:'https://farmacia.arturoalvarez.website/',
    github:'https://github.com/Artufelii/farmaciajesus-api'
  },
  {
    id: 5,
    img:"https://res.cloudinary.com/fragmods/image/upload/v1787554404/FragMods_main_iyok0p.png",
    title:'Fragmods',
    type:'Full Stack dev',
    year:'2019',
    desc:'An e-commerce platform for custom and competitive console controllers, allowing users to design and purchase personalized controllers for competitive gaming. Built with a Node.js and Express backend rendered via EJS, with MongoDB for product and order management and a responsive Bootstrap interface. Professional project: the source repository is not public.',
    tech:['Node js', 'MongoDB', 'ejs', 'Express', 'Bootstrap', 'Javascript'],
    url:'https://fragmods.arturoalvarez.website/'
  }
]

export const languages = [
	{img: javascript, title: 'JavaScript'},
	{img: typescript, title: 'TypeScript'},
	{img: php, title: 'PHP'},
	{img: python, title: 'Python'},
	{img: rust, title: 'Rust'},
	{img: html, title: 'HTML'},
	{img: css, title: 'CSS'},
]

export const frameworks = [
	{img: reactLogo, title: 'React js'},
	{img: next, title: 'Next js'},
	{img: laravel, title: 'Laravel'},
	{img: express, title: 'Express'},
	{img: flask, title: 'Flask'},
	{img: rocket, title: 'Rocket'},
	{img: tauri, title: 'Tauri'},
]

export const skills = [
	{img: mongo, title: 'MongoDB'},
	{img: sql, title: 'SQL'},
	{img: api, title: 'API rest'},
]
