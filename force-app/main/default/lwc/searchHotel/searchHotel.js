import { LightningElement, track,wire } from 'lwc';
import getListOfHotel from '@salesforce/apex/HotelSearchController.getListOfHotel';
import getRatings from '@salesforce/apex/HotelSearchController.getRatings';
import getAmenities from '@salesforce/apex/HotelSearchController.getAmenities';
import getFilteredHotels from '@salesforce/apex/HotelSearchController.getFilteredHotels';

export default class SearchHotel extends LightningElement {
 
    @track hotelRecord;
    @track error;
    @track city;
    @track ratingOptions=[];
    @track selectedRatings=[];
    @track filteredHotels=[];
    @track amenitiesOptions=[];
    @track selectedAmenities=[];
    @track selectedPriceRange=1000;

    @wire(getRatings)
    wiredRating({data,error}){
        if(data){
            this.ratingOptions=data.map((rating)=>({label: rating +' Stars',value: rating}));
        }
        else if(error)
        {
            console.error('Error fetching rating',error);
            }
        }

        
    @wire(getAmenities)
    wiredAmenities({data,error}){
        if(data){
            this.amenitiesOptions=data.map((amenities)=>({label: amenities,value: amenities}));
            }
        else if(error)
        {
            console.error('Error fetching amenities',error);
        } 
    }
    handleDestinationCity(event){
        console.log("handleDestinationCity function");
        this.city=event.target.value;
        
    }
    handleAmenitiesChange(event){
          console.log("handleAmenitiesChange function");
        this.selectedAmenities=event.detail.value;
        this.fetchFilteredHotels();
    }
    handleRatingChange(event){
        console.log("handleRatingChange function");
        this.selectedRatings=event.detail.value;
        this.fetchFilteredHotels();
    }
    handleSliderChange(event){
        console.log("handleSliderChange function");
        this.selectedPriceRange=event.detail.value;
        this.fetchFilteredHotels()
    }
    handleSearchHotel(){
         console.log("handleSearchHotel function");
        getListOfHotel({city:this.city}).then(result=>{
            this.hotelRecord=result;
            console.log("Hotel Record ",result);
            this.error=undefined;
        }).catch(error=>{
            this.error=error;
            this.hotelRecord=undefined;})
    }
    fetchFilteredHotels(){
        console.log("fetchFilteredHotels function");
        getFilteredHotels({city:this.city,selectedAmenities:this.selectedAmenities,selectedRatings:this.selectedRatings, minPrice: this.selectedPriceRange}).then(result=>{
            this.hotelRecord=result;
            console.log("filtered hotel record ",result);
            this.error=undefined;
        }).catch(error=>{   
            this.error=error.body.message;
            this.hotelRecord=undefined;
        });
    }




}


    
