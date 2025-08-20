import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Layout } from './pages/layout/layout';
import { NotFound } from './pages/not-found/not-found';
import { Dashboard } from './pages/dashboard/dashboard';
import { SeaFarers } from './pages/sea-farers/sea-farers';
import { Setting } from './pages/setting/setting';
import { Vacancies } from './pages/vacancies/vacancies';
import { Vesseles } from './pages/vesseles/vesseles'; 
import { Payroll } from './pages/payroll/payroll';
import { Planning } from './pages/planning/planning';
import { PreJoining } from './pages/pre-joining/pre-joining';
import { Reports } from './pages/reports/reports';
import { PersonalData } from './Sidebarpages/personal-data/personal-data';
import { ContactData } from './Sidebarpages/contact-data/contact-data';
import { Offshoredata } from './Sidebarpages/offshoredata/offshoredata';
import { EducationalQualifications } from './Sidebarpages/educational-qualifications/educational-qualifications';
import { Certificate } from './Sidebarpages/certificate/certificate';
import { OtherTraining } from './Sidebarpages/STCW/other-training/other-training';
import { LanguagesKnown } from './Sidebarpages/languages-known/languages-known';
import { MedicalData } from './Sidebarpages/Health/medical-data/medical-data';
import { PayrollDetails } from './Sidebarpages/payroll-details/payroll-details';
import { References } from './Sidebarpages/references/references';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },

  { path: 'layout', component: Layout, children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'vacancies', component: Vacancies },

      { path: 'seafarers', component: SeaFarers, children: [
          { path: '', redirectTo: 'personaldata', pathMatch: 'full' },
          { path: 'personaldata', component: PersonalData },
          { path: 'contactdata', component: ContactData },
          { path: 'offshoredata', component: Offshoredata },
          { path: 'educationalqualifications', component: EducationalQualifications },
          { path: 'certificate', component: Certificate },
          { path: 'othertraining', component: OtherTraining },
          { path: 'languagesknown', component: LanguagesKnown },          
          { path: 'medicaldata', component: MedicalData },
          { path: 'payrolldetails', component: PayrollDetails },          
          { path: 'references', component: References },
        ],
      },
     
      { path: 'vessels', component: Vesseles },
      { path: 'pre-joining', component: PreJoining },    
      { path: 'planning', component: Planning },
      { path: 'payroll', component: Payroll },
      { path: 'reports', component: Reports },
      { path: 'setting', component: Setting },

      
      { path: '**', component: NotFound },
    ],
  },
];
