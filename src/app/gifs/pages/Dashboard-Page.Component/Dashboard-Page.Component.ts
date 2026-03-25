import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";

import { SideMenu } from "../../components/side-menu/side-menu/side-menu";


@Component({
  selector: 'app-dashboard-page.component',
  imports: [RouterOutlet,SideMenu],
  templateUrl: './Dashboard-Page.Component.html',
  styleUrl: './Dashboard-Page.Component.css',
})
export default class DashboardPageComponent {

 }
