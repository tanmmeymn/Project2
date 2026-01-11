public with sharing class ReservationController {
    @AuraEnabled(cacheable=true)
    public static List<Reservation__c> getAllReservations(){
        return [SELECT Id, Name, Date_of_Reservation__c,Check_in_Date__c, Check_out_Date__c, Phone__c, 
        Email_Id__c, Room__c, Search_Hotel__c, Total_Price__c, Room_Name__c, Status__c FROM Reservation__c];

    }
    @AuraEnabled(cacheable=true)
   public static List<Customer__c>getAllCustomers(){
       return [SELECT id, Name,Aadhar_Card_Number__c ,Email_Id__c,Phone__c FROM Customer__c];
   }
}
