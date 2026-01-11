import { LightningElement } from 'lwc';
import backgroundURL from '@salesforce/resourceUrl/Backgroundimgforhotel';
export default class Information extends LightningElement {


    get backgroundStyle() {
        return `height:22rem; background-image: url(${backgroundURL}); background-repeat: no-repeat; background-size:cover; `;
    }

    cities=['Pune','Mumbai','Delhi','Chennai','Kolkata','Lucknow','Gurgaon','Goa','Ahmedabad','Indore'];

}