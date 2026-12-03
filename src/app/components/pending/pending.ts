import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
@Component({selector:'app-pending',standalone:true,imports:[RouterLink],template:`<section class="panel"><h1>{{title}}</h1><p>Module en cours d’intégration par un autre membre du groupe.</p><a class="btn" routerLink="/">Accueil</a></section>`})
export class Pending { title:string; constructor(route:ActivatedRoute){this.title=route.snapshot.data['title'];} }
