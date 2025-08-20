"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.PersonalData = void 0;
// src/app/Sidebarpages/personal-data/personal-data.ts
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var save_seafarer_request_1 = require("../../services/save-seafarer-request");
var small_bus_1 = require("../../services/small-bus");
var PersonalData = /** @class */ (function () {
    function PersonalData() {
        var _this = this;
        this.fb = core_1.inject(forms_1.FormBuilder);
        this.api = core_1.inject(save_seafarer_request_1.SeafarersService);
        this.bus = core_1.inject(small_bus_1.SmallBus);
        this.saving = false;
        // demo lists – replace with your real data
        this.employees = [
            { id: 1, name: 'John Doe' },
            { id: 2, name: 'Jane Smith' },
            { id: 3, name: 'Michael Johnson' },
        ];
        this.sponsors = [
            { id: 5, name: 'John Doe' },
            { id: 6, name: 'Jane Smith' },
        ];
        this.form = this.fb.group({
            // REQUIRED by backend
            EmpId: [null, forms_1.Validators.required],
            PassPortIssueDate: [null, forms_1.Validators.required],
            IDExpiryDate: [null, forms_1.Validators.required],
            VisaSponsorId: [null, forms_1.Validators.required],
            VisaIssueDate: [null, forms_1.Validators.required],
            VisaExpiryDate: [null, forms_1.Validators.required],
            // Optional
            Nationality: [''],
            BirthDate: [null],
            Age: [{ value: null, disabled: true }],
            PlaceOfBirth: [''],
            Religion: [''],
            MaritalStatus: [''],
            NameOfSpouse: [''],
            NoOfChildren: [null],
            BodyWeight: [null],
            Height: [null],
            NearestAirport: [''],
            Remarks: [''],
            JobName: [''],
            VisaUAEIdNO: [''],
            ResidenceNumber: [''],
            SeamanBookNO: ['']
        });
        this.form.get('BirthDate').valueChanges.subscribe(function (d) {
            _this.form.get('Age').setValue(d ? _this.calcAge(d) : null, { emitEvent: false });
        });
    }
    PersonalData.prototype.calcAge = function (dateStr) {
        var d = new Date(dateStr);
        if (Number.isNaN(d.getTime()))
            return null;
        var diff = Date.now() - d.getTime();
        return Math.max(0, new Date(diff).getUTCFullYear() - 1970);
    };
    PersonalData.prototype.dateOrNull = function (v) {
        if (!v)
            return null;
        if (typeof v === 'string')
            return v; // 'YYYY-MM-DD'
        if (v instanceof Date)
            return v.toISOString().slice(0, 10);
        return null;
    };
    PersonalData.prototype.dateWithMidnightOrNull = function (v) {
        var d = this.dateOrNull(v);
        return d ? d + "T00:00:00" : null;
    };
    // helpful while wiring things up
    PersonalData.prototype.logAllValues = function () {
        console.log('--- FORM VALUES ---');
        Object.entries(this.form.getRawValue()).forEach(function (_a) {
            var k = _a[0], val = _a[1];
            return console.log(k + ":", val);
        });
    };
    PersonalData.prototype.onSubmit = function () {
        var _this = this;
        var _a;
        if (this.saving)
            return;
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            // optionally focus first invalid
            var firstInvalid = Object.keys(this.form.controls).find(function (k) { var _a; return (_a = _this.form.get(k)) === null || _a === void 0 ? void 0 : _a.invalid; });
            if (firstInvalid) {
                var el = document.querySelector("[formControlName=\"" + firstInvalid + "\"]");
                el === null || el === void 0 ? void 0 : el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                (_a = el === null || el === void 0 ? void 0 : el.focus) === null || _a === void 0 ? void 0 : _a.call(el);
            }
            this.logAllValues(); // shows what's still null
            return;
        }
        var v = this.form.getRawValue();
        var payload = {
            entity: {
                EmpId: Number(v.EmpId),
                PassPortIssueDate: this.dateOrNull(v.PassPortIssueDate),
                IDExpiryDate: this.dateOrNull(v.IDExpiryDate),
                VisaSponsorId: Number(v.VisaSponsorId),
                VisaIssueDate: this.dateWithMidnightOrNull(v.VisaIssueDate),
                VisaExpiryDate: this.dateWithMidnightOrNull(v.VisaExpiryDate),
                SeamanBookNO: v.SeamanBookNO || null,
                Remarks: v.Remarks || null,
                NameOfSpouse: v.NameOfSpouse || null,
                NoOfChildren: v.NoOfChildren != null ? Number(v.NoOfChildren) : null,
                BodyWeight: v.BodyWeight != null ? Number(v.BodyWeight) : null,
                Height: v.Height != null ? Number(v.Height) : null,
                NearestAirport: v.NearestAirport || null,
                VisaUAEIdNO: v.VisaUAEIdNO || null
            }
        };
        this.saving = true;
        this.api.saveSeafarer(payload).subscribe({
            next: function (res) {
                _this.saving = false;
                if (res === null || res === void 0 ? void 0 : res.Result) {
                    // success → tell listeners, clear form
                    _this.bus.announceSeafarerSaved();
                    _this.form.reset();
                }
                else {
                    alert((res === null || res === void 0 ? void 0 : res.ErrorMessage) || 'Saved Failed');
                }
            },
            error: function (err) {
                var _a;
                _this.saving = false;
                console.error('SaveSeafarer error', err);
                alert(((_a = err === null || err === void 0 ? void 0 : err.error) === null || _a === void 0 ? void 0 : _a.error_description) || (err === null || err === void 0 ? void 0 : err.message) || 'Saved Failed');
            }
        });
    };
    PersonalData = __decorate([
        core_1.Component({
            selector: 'app-personal-data',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.ReactiveFormsModule],
            templateUrl: './personal-data.html'
        })
    ], PersonalData);
    return PersonalData;
}());
exports.PersonalData = PersonalData;
