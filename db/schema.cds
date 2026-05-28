namespace com.perceptio;

using {cuid} from '@sap/cds/common';

entity Reports {
    society      : String(255);
    description  : String(255);
    year         : Date;
    documentType : String(255);
    documentDate : Date;
}
