using com.perceptio as db from '../db/schema';

service ReportService @(path: 'odata/v4/reports') {
    entity Reports as projection on db.Reports;

    action createReport(society: String(255), description: String(255), year: Date, documentType: String(255), documentDate: Date) returns Reports;
}