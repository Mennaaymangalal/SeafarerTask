"use strict";
exports.__esModule = true;
exports.routes = void 0;
var login_1 = require("./pages/login/login");
var layout_1 = require("./pages/layout/layout");
var not_found_1 = require("./pages/not-found/not-found");
var dashboard_1 = require("./pages/dashboard/dashboard");
var sea_farers_1 = require("./pages/sea-farers/sea-farers");
var setting_1 = require("./pages/setting/setting");
var vacancies_1 = require("./pages/vacancies/vacancies");
var vesseles_1 = require("./pages/vesseles/vesseles");
var payroll_1 = require("./pages/payroll/payroll");
var planning_1 = require("./pages/planning/planning");
var pre_joining_1 = require("./pages/pre-joining/pre-joining");
var reports_1 = require("./pages/reports/reports");
var personal_data_1 = require("./Sidebarpages/personal-data/personal-data");
var contact_data_1 = require("./Sidebarpages/contact-data/contact-data");
var offshoredata_1 = require("./Sidebarpages/offshoredata/offshoredata");
var educational_qualifications_1 = require("./Sidebarpages/educational-qualifications/educational-qualifications");
var certificate_1 = require("./Sidebarpages/certificate/certificate");
var other_training_1 = require("./Sidebarpages/STCW/other-training/other-training");
var languages_known_1 = require("./Sidebarpages/languages-known/languages-known");
var medical_data_1 = require("./Sidebarpages/Health/medical-data/medical-data");
var payroll_details_1 = require("./Sidebarpages/payroll-details/payroll-details");
var references_1 = require("./Sidebarpages/references/references");
exports.routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: login_1.Login },
    { path: 'layout', component: layout_1.Layout, children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: dashboard_1.Dashboard },
            { path: 'vacancies', component: vacancies_1.Vacancies },
            { path: 'seafarers', component: sea_farers_1.SeaFarers, children: [
                    { path: '', redirectTo: 'personaldata', pathMatch: 'full' },
                    { path: 'personaldata', component: personal_data_1.PersonalData },
                    { path: 'contactdata', component: contact_data_1.ContactData },
                    { path: 'offshoredata', component: offshoredata_1.Offshoredata },
                    { path: 'educationalqualifications', component: educational_qualifications_1.EducationalQualifications },
                    { path: 'certificate', component: certificate_1.Certificate },
                    { path: 'othertraining', component: other_training_1.OtherTraining },
                    { path: 'languagesknown', component: languages_known_1.LanguagesKnown },
                    { path: 'medicaldata', component: medical_data_1.MedicalData },
                    { path: 'payrolldetails', component: payroll_details_1.PayrollDetails },
                    { path: 'references', component: references_1.References },
                ]
            },
            { path: 'vessels', component: vesseles_1.Vesseles },
            { path: 'pre-joining', component: pre_joining_1.PreJoining },
            { path: 'planning', component: planning_1.Planning },
            { path: 'payroll', component: payroll_1.Payroll },
            { path: 'reports', component: reports_1.Reports },
            { path: 'setting', component: setting_1.Setting },
            { path: '**', component: not_found_1.NotFound },
        ]
    },
];
