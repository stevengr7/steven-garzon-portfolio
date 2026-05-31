import { Component } from '@angular/core';
import { Navbar } from '../../shared/navbar/navbar';
import { GlobalImpact } from '../global-impact/global-impact';
import { About } from '../about/about';
import { Experience } from '../experience/experience';
import { Highlights } from '../highlights/highlights';
import { TechStack } from '../tech-stack/tech-stack';
import { Education } from '../education/education';
import { Certifications } from '../certifications/certifications';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-home',
  imports: [
    Navbar,
    GlobalImpact,
    About,
    Experience,
    Highlights,
    TechStack,
    Education,
    Certifications,
    Contact
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {}