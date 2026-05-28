const cds = require('@sap/cds');
const { SELECT, INSERT } = require('@sap/cds/lib/ql/cds-ql');

module.exports = class ReportService extends cds.ApplicationService {
    async init(){
        this.on('createReport', async (req)=>{
            const { society, description, year, documentType, documentDate } = req.data;
            
            //Validations
            if(!society) return req.error(400, 'Society is required');
            if(!year) return req.error(400, 'Year is required');

            //Check if report exists with same society and year
            const exist = await SELECT.one(Reports).where({ society, year });
            if(exist) return req.error(409, 'Report already exists for this society and year');

            await INSERT.into(Reports).entries({ society, description, year, documentType, documentDate }); 
            return SELECT.one(Reports).where({ society, year });
        });

        this.before('UPDATE', Reports, (req)=>{
            return req.error(403, 'Update operation is not allowed on Reports');
        });
        await super.init();
    }
}