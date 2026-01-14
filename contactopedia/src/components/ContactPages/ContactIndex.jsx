import { useState } from "react";
import FavoriteContact from "./FavoriteContact";
import GeneralContacts from "./GeneralContacts";
import AddContact from "./AddContact";
import AddRandomContact from "./AddRandomContact";

function ContactIndex(){
    const [contactList,setContactList] = useState([
    {
      id: 1,
      name: "Ben Parker",
      phone: "666-666-7770",
      email: "ben@dotnetmastery.com",
      isFavorite: false,
    },
    {
      id: 2,
      name: "Kathy Patrick",
      phone: "111-222-0000",
      email: "kathy@dotnetmastery.com",
      isFavorite: true,
    },
    {
      id: 3,
      name: "Paul Show",
      phone: "999-222-1111",
      email: "paul@dotnetmastery.com",
      isFavorite: true,
    }
    ]);

    const [selectedContact,setSelectedContact]=useState(null);
    const [isUpdating,setIsUpdating] = useState(false);

    function handleUpdateClick(contact){
        setIsUpdating(true);
        setSelectedContact(contact);
    }

    function handleCancelContact(){
       setIsUpdating(false);
       setSelectedContact(null);
    }

    function handleFavoriteClick(contact){
        setContactList((prevState)=>{
            return prevState.map((obj)=>{
                if(obj.id === contact.id){
                    return {...obj,isFavorite:!obj.isFavorite}
                }
                return obj;
            })
        })
    }

    function removeContacts(){
        setContactList([]);
    }

    function handleUpdateContact(contact){
         setContactList((prevState)=>{
            return prevState.map((obj)=>{
                if(obj.id === contact.id){
                    return {...obj,
                        name: contact.name,
                        email:contact.email,
                        phone:contact.phone
                    }
                }
                return obj;
            })
        })
        setIsUpdating(false);
        setSelectedContact(null);
        return {status:"success",msg:"Contact updated successfully"}
    }

    function handleRandomContact(newContact){
        const newFinalContact = {
            ...newContact,
            id: contactList.length >0 ? contactList[contactList.length-1].id + 1 :  1,
            isFavorite : false
        }

        setContactList((prevState) =>{
            return prevState.concat([newFinalContact])
        })
        return {status:"success",msg:"Random Contact created successfully"}
    }

    function handleAddContact(newContact){
        //validation
        const duplicateRecord = contactList.filter((x)=>{
            if(x.phone === newContact.phone && x.name === newContact.name){
                return true
            }
        })
        if(duplicateRecord.length >0){
            return {status:"error",msg:"Duplicate record"}
        }
        const newFinalContact = {
            ...newContact,
            id: contactList.length >0 ? contactList[contactList.length-1].id + 1 :  1,
            isFavorite : false
        }

        setContactList((prevState) =>{
            return prevState.concat([newFinalContact])
        })
        return {status:"success",msg:"Contact created successfully"}
    }

    function handleContactDelete(contactId){
        setContactList((prevState)=>{
            return prevState.filter(obj => obj.id !== contactId)
        })
    }

    return(
        <div className="container" style={{minHeight:"85vh"}}>
            <div className="py-3">
                <div className="row py-2">
                    <div className="col-6">
                        <AddRandomContact handleRandomContact={handleRandomContact}></AddRandomContact>
                    </div>
                    <div className="col-6">
                        <button className="btn btn-danger form-control"
                        onClick={removeContacts}>Remove All</button>
                    </div>
                </div>
                <div className="py-2">
                    <div className="col-12">
                        <AddContact addContact={handleAddContact}
                             handleUpdateContact={handleUpdateContact}
                             handleCancelContact={handleCancelContact}
                            isUpdating={isUpdating}
                            selectedContact={selectedContact}/>
                    </div>
                </div>
                <div className="py-2">
                    <div className="col-12">
                        <FavoriteContact favoriteClick={handleFavoriteClick}
                               contactDeleteClick={handleContactDelete}
                               contactUpdateClick = {handleUpdateClick}
                        contacts={contactList.filter(a=> a.isFavorite == true)}/>
                    </div>
                </div>
                <div className="py-2">
                    <div className="col-12">
                        <GeneralContacts contactDeleteClick = {handleContactDelete}
                             favoriteClick={handleFavoriteClick}
                              contactUpdateClick = {handleUpdateClick}
                        contacts={contactList.filter(a=> a.isFavorite != true)}/>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ContactIndex