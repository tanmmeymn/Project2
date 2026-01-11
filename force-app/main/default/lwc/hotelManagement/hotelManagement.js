import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import backgroundURL from '@salesforce/resourceUrl/hotel1';
import backgroundURL2 from '@salesforce/resourceUrl/hotel2';
import {NavigationMixin} from 'lightning/navigation';

export default class HotelManagement extends  NavigationMixin (LightningElement) {
    recordId;

     get backgroundStyle(){
        return `height:50rem; background-image: url(${backgroundURL}); background-repeat: no-repeat; background-size:cover; `
     }
     get backgroundStyle2(){
        return `height:50rem; background-image: url(${backgroundURL2}); background-repeat: no-repeat; background-size:cover; `
     }
    handleSubmit(event) {
        console.log("onsubmit event EditForm"+ event.detail.fields);

    }
    handleSuccess() {
        const evt = new ShowToastEvent({
            title: 'Success!',
            message: 'Room Booked Enjoy your stay at Premium hotels',
            variant: 'success'
        }); this.dispatchEvent(evt);
        
        let cmpDef={componentDef:"c:thankYouPage"};
        let encodeDef= btoa(JSON.stringify(cmpDef));
        this[NavigationMixin.Navigate]({

            type: 'standard__webPage',
            attributes: {
                url: "/one/one.app#"+encodeDef
            }
        });


    }


}