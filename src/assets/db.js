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

// TODO: Change url for live demos url on my own sever and check github repos 
export const jobs = [
  {
    id: 1,
    img:"https://res.cloudinary.com/fragmods/image/upload/v1680906064/censos_t7jvni.png",
    title:'Censos App',
    type:'Full Stack dev',
    year:'2022',
    desc:'A full-stack web application for business registration and census management in Coacalco City, Mexico. Built with a Rust backend for reliable data processing and a React frontend for a smooth user experience.',
    tech:['Rust', 'Rocket', 'React', 'Typescript', 'MySQL'],
    url:'http://arturoalvarez.servehalflife.com:8084/',
    github:'https://github.com/Artufelii/censos-app'
  },
  {
    id: 2,
    img:"https://res.cloudinary.com/fragmods/image/upload/v1680652946/personal/elrincon_fvhsxx.png",
    title:'El Rincon',
    type:'Full Stack dev',
    year:'2022',
    desc:'A full-featured administrative system for a restaurant, providing an online menu and management tools. Built with Next.js for performance and MongoDB for flexible data management, using sockets for real-time communication with the database.',
    tech:['Next.js', 'MongoDB', 'Mongoose'],
    url:'http://arturoalvarez.servehalflife.com:8083/',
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
    url:'http://arturoalvarez.servehalflife.com:8081/',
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
    url:'http://arturoalvarez.servehalflife.com:8082/',
    github:'https://github.com/Artufelii/farmaciajesus-api'
  },
  {
    id: 5,
    img:"https://res.cloudinary.com/fragmods/image/upload/v1787554404/FragMods_main_iyok0p.png",
    title:'Fragmods',
    type:'Full Stack dev',
    year:'2019',
    desc:'An e-commerce platform for custom and competitive console controllers, allowing users to design and purchase personalized controllers for competitive gaming. Built with a Node.js and Express backend rendered via EJS, with MongoDB for product and order management and a responsive Bootstrap interface.',
    tech:['Node js', 'MongoDB', 'ejs', 'Express', 'Bootstrap', 'Javascript'],
    url:'http://arturoalvarez.servehalflife.com:8080/',
    github:'https://github.com/FaBliiN/fragmods2020'
  }
]

export const languages = [
	{img: javascript, title: 'JavaScript'},
	{img: typescript, title: 'TypeScript'},
	{img: python, title: 'Python'},
	{img: rust, title: 'Rust'},
	{img: html, title: 'HTML'},
	{img: css, title: 'CSS'},
]

export const frameworks = [
	{img: reactLogo, title: 'React js'},
	{img: express, title: 'Express'},
	{img: next, title: 'Next js'},
	{img: flask, title: 'Flask'},
	{img: rocket, title: 'Rocket'},
]

export const skills = [
	{img: mongo, title: 'MongoDB'},
	{img: sql, title: 'SQL'},
	{img: api, title: 'API rest'},
]
