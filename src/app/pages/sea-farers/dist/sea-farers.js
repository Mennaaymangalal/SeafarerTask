"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.SeaFarers = void 0;
var common_1 = require("@angular/common");
var core_1 = require("@angular/core");
var button_1 = require("@angular/material/button");
var checkbox_1 = require("@angular/material/checkbox");
var menu_1 = require("@angular/material/menu");
var paginator_1 = require("@angular/material/paginator");
var sort_1 = require("@angular/material/sort");
var table_1 = require("@angular/material/table");
var divider_1 = require("@angular/material/divider");
var router_1 = require("@angular/router");
var form_field_1 = require("@angular/material/form-field");
var input_1 = require("@angular/material/input");
var rxjs_1 = require("rxjs");
var toggle_modal_1 = require("../../components/toggle-modal/toggle-modal");
var display_columns_1 = require("../../components/display-columns/display-columns");
var small_bus_1 = require("../../services/small-bus");
var get_all_sea_farers_1 = require("../../services/get-all-sea-farers");
var SeaFarers = /** @class */ (function () {
    function SeaFarers() {
        this.showFilters = false;
        this.tableHeight = 520;
        this.trackByKey = function (_, c) { return c.key; };
        this.allColumns = [
            { key: 'EmployeeCode', label: 'EMP ID', visible: true },
            { key: 'EmployeeName', label: 'Name', visible: true },
            { key: 'Mobile', label: 'Mobile', visible: true },
            { key: 'Email', label: 'Email', visible: true },
            { key: 'Age', label: 'Age', visible: true },
            { key: 'Salary', label: 'Salary', visible: true },
            { key: 'Nationality', label: 'Nationality', visible: true },
            { key: 'BirthPlace', label: 'Birth Place', visible: true },
            { key: 'BirthDate', label: 'Date of Birth', visible: true },
            { key: 'JobName', label: 'Rank', visible: true },
            { key: 'NationalId', label: 'Passport', visible: true },
            { key: 'actions', label: 'Actions', visible: true, locked: true },
        ];
        this.displayedColumns = [];
        this.allData = [];
        this.dataSource = new table_1.MatTableDataSource([]);
        this.api = core_1.inject(get_all_sea_farers_1.GetAllSeaFarersService);
        this.bus = core_1.inject(small_bus_1.SmallBus);
        this.destroy$ = new rxjs_1.Subject();
    }
    SeaFarers.prototype.ngOnInit = function () {
        var _this = this;
        this.updateDisplayedColumns();
        this.getAllSeaFarers();
        // table refresh on successful save
        this.bus.seafarerSaved$
            .pipe(rxjs_1.takeUntil(this.destroy$))
            .subscribe(function () { return _this.getAllSeaFarers(); });
    };
    SeaFarers.prototype.ngAfterViewInit = function () {
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.dataSource.filterPredicate = function (data, filter) {
            var term = filter.trim().toLowerCase();
            if (!term)
                return true;
            return Object.keys(data !== null && data !== void 0 ? data : {}).some(function (k) { var _a; return String((_a = data[k]) !== null && _a !== void 0 ? _a : '').toLowerCase().includes(term); });
        };
    };
    SeaFarers.prototype.ngOnDestroy = function () {
        this.destroy$.next();
        this.destroy$.complete();
    };
    SeaFarers.prototype.getAllSeaFarers = function () {
        var _this = this;
        this.api.getAll().subscribe({
            next: function (res) {
                _this.allData = (res === null || res === void 0 ? void 0 : res.Data) || [];
                _this.dataSource.data = _this.allData;
            },
            error: function (err) {
                var _a;
                console.error('API error:', err);
                alert(((_a = err === null || err === void 0 ? void 0 : err.error) === null || _a === void 0 ? void 0 : _a.error_description) || (err === null || err === void 0 ? void 0 : err.message) || 'Failed to load seafarers');
            }
        });
    };
    SeaFarers.prototype.applyFilter = function (event) {
        var _a;
        var value = event.target.value || '';
        this.dataSource.filter = value.trim().toLowerCase();
        (_a = this.dataSource.paginator) === null || _a === void 0 ? void 0 : _a.firstPage();
    };
    SeaFarers.prototype.onColumnsChange = function (cols) {
        this.allColumns = cols.map(function (c) { return c.locked ? __assign(__assign({}, c), { visible: true }) : c; });
        this.updateDisplayedColumns();
    };
    SeaFarers.prototype.updateDisplayedColumns = function () {
        this.displayedColumns = this.allColumns.filter(function (c) { return c.visible; }).map(function (c) { return c.key; });
        if (!this.displayedColumns.includes('actions'))
            this.displayedColumns.push('actions');
    };
    SeaFarers.prototype.onEdit = function (row) { console.log('Edit', row); };
    SeaFarers.prototype.onDelete = function (row) { console.log('Delete', row); };
    __decorate([
        core_1.ViewChild(paginator_1.MatPaginator)
    ], SeaFarers.prototype, "paginator");
    __decorate([
        core_1.ViewChild(sort_1.MatSort)
    ], SeaFarers.prototype, "sort");
    SeaFarers = __decorate([
        core_1.Component({
            selector: 'app-sea-farers',
            standalone: true,
            imports: [
                common_1.CommonModule,
                table_1.MatTableModule,
                paginator_1.MatPaginatorModule,
                sort_1.MatSortModule,
                menu_1.MatMenuModule,
                checkbox_1.MatCheckboxModule,
                button_1.MatButtonModule,
                divider_1.MatDividerModule,
                toggle_modal_1.ToggleModal,
                router_1.RouterOutlet,
                display_columns_1.DisplayColumns,
                form_field_1.MatFormFieldModule,
                input_1.MatInputModule,
            ],
            templateUrl: './sea-farers.html',
            styleUrls: ['./sea-farers.css']
        })
    ], SeaFarers);
    return SeaFarers;
}());
exports.SeaFarers = SeaFarers;
