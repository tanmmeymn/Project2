import { LightningElement,track,wire} from 'lwc';
import getAllCustomer from '@salesforce/apex/ReservationController.getAllCustomers';
import getAllReservations from '@salesforce/apex/ReservationController.getAllReservations';
//import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import Id from '@salesforce/user/Id';
import { getRecord } from 'lightning/uiRecordApi';
import userName from '@salesforce/schema/User.Name';
import Role from '@salesforce/schema/User.UserRole.Name';
export default class Dashboard extends LightningElement {
    // userId=Id;
    // userName;
    // role;
    
    // @wire(getRecord,{recordId:Id , fields:[userName,Role]})
    // fetchusername({data,error}) {
    //         if(data.fields.Name.value != null) {
    //         this.userName = data.fields.Name.value;
    //         } else if (error) {
    //         console.error('Error fetching user name',error);
    //     }
    // }

    

    @track reservations = [];
    @track customers = [];
    @track showReservation = false;
    @track showCustomer = false;


    getReservation() {
        getAllReservations().then(result => {
            console.log("result" ,result)
            this.reservations = result;
            this.showReservation = true;

        }).catch(error => {
            console.error(error);
        })
    }

    getCustomer(){
        getAllCustomer().then(result => {
            this.customers = result;
            this.showCustomer = true;
        }).catch(error => {
            console.error(error);
        })

    }
     hideCustomerData(){
        this.showCustomer = false;
     }
     hideReservationData(){
        this.showReservation = false;
     }






}