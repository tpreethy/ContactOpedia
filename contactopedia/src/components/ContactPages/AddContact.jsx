import { useState,useEffect } from "react";
function AddContact(props){
    const [messages,setMessages] = useState({
        errorMessage:"",
        successMessage:""
    })

    const [formData,setFormData] = useState({
        name:"",
        email:"",
        phone:""
    })

    useEffect(()=>{
        if(props.isUpdating && props.selectedContact){
            setFormData({
                name:props.selectedContact.name,
                email:props.selectedContact.email,
                phone:props.selectedContact.phone
            })
        }else{
            setFormData({
                name:"",
                email:"",
                phone:""
            })
        }

    },[props.isUpdating,props.selectedContact])

    function handleFormInputChange(e){
        setFormData({
            ...formData,
            [e.target.name]:e.target.value,
        })
    }

    function handleFormSubmit(formData){
        const contactData ={
            name:formData.get("name"),
            email: formData.get("email"),
            phone: formData.get("phone")
        }
        try{
            let response = undefined;
            if(props.isUpdating && props.selectedContact){
                 response = props.handleUpdateContact({id:props.selectedContact.id,
                    isFavorite:props.selectedContact.isFavorite,
                    ...contactData});
            }
            else{
                 response = props.addContact(contactData);
            }
            
            if(response.status == "success"){
                setMessages({errorMessage:undefined,successMessage:response.msg})
                if(!props.isUpdating){
                    setFormData({
                        name:"",
                        email:"",
                        phone:""
                    })
                }
            }
            else{
                setMessages({errorMessage:response.msg,successMessage:undefined})
            }
        }
        catch(error){
            console.error("Error adding contact", error);
            setMessages({errorMessage:"Error Encountered",successMessage:undefined})
        }
    }

    return(
        <div className="border col-12 text-white p-2">
            <form action={handleFormSubmit}>
                <div className="row p-2">
                    <div className="col-12 text-white-50 text-center h5">{props.isUpdating?"Update Contact":"Add a new Contact"}</div>
                    <div className="col-12 col-md-4 p-1">
                        <input name="name" placeholder="Name..." className="form-control form-control-sm"
                           value={formData.name}
                           onChange={handleFormInputChange}></input>
                    </div>
                    <div className="col-12 col-md-4 p-1">
                        <input name="email" placeholder="Email..." className="form-control form-control-sm"
                             value={formData.email}
                             onChange={handleFormInputChange}></input>
                    </div>
                    <div className="col-12 col-md-4 p-1">
                        <input name="phone" placeholder="Phone..." className="form-control form-control-sm"
                            value={formData.phone}
                            onChange={handleFormInputChange}></input>
                    </div>            

                    {messages.successMessage && <div className="col-12 text-center text-success">
                        {messages.successMessage}
                        </div>
                    }
                    {messages.errorMessage && <div className="col-12 text-center text-success">{messages.errorMessage}</div>}
                    <div className="col-12">
                        <button className="btn btn-primary btn-sm form-control">{props.isUpdating?"Update":"Create"} </button>
                    </div>
                    {props.isUpdating && (<div className="col-12">
                        <button className="btn btn-danger btn-sm form-control" onClick={() => props.handleCancelContact()}>Cancel</button>
                    </div>
                    )}

                </div>
            </form>
        </div>
    )
}

export default AddContact