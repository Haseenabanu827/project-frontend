import React, { useContext } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import { useHttpClient } from '../hooks/http-hook';
import { AuthContext } from '../context/auth-context';
import moment from "moment"; // ✅ using moment correctly
import { BASE_API_URL } from '../api/api';

const ViewFood = props => {
    const auth = useContext(AuthContext);
    const { sendRequest } = useHttpClient();

    const { userId: recId, foodId } = useParams();
    const navigate = useNavigate();

    function checkId() {
        return auth.userId === recId;
    }

    const deletefood = async (e) => {
        e.preventDefault();
        try {
            const responseData = await sendRequest(
                BASE_API_URL + '/deletefood',
                'DELETE',
                JSON.stringify({ foodId }),
                {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + auth.token
                }
            );
            if (responseData) {
                navigate('/reqforfood');
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <div className="container card mt-5">
                <div className="row my-2">
                    <div className="col-lg-4 order-lg-1 text-center mt-4">
                        <div className="container mt-3">
                            <img 
                                src={props.items.Url} 
                                className="mx-auto img-fluid img-circle d-block" 
                                alt="avatar" 
                            />
                        </div>
                        <h3 className="mt-2">{props.items.name}</h3>
                    </div>

                    <div className="col-lg-8 order-lg-2 mt-3">
                        <div className="tab-content py-4">
                            <div className="tab-pane active">
                                <div className="row">
                                    <div className="col-md-12">
                                        <p><strong>Food Name : </strong>{props.items.name}</p>
                                        <p><strong>Function Name : </strong>{props.items.funcname}</p>
                                        <p><strong>Food Type : </strong>{props.items.foodtype}</p>
                                        <p><strong>Food Description : </strong>{props.items.description}</p>
                                        <p><strong>Donator Contact No : </strong>{props.items.mobile}</p>

                                        <p>
                                            <strong>Food Quality : </strong>{props.items.quality}, 
                                            <strong> Food Quantity : </strong>{props.items.quantity}
                                        </p>

                                        <p>
                                            <strong>Food Cooked Time : </strong>
                                            {moment(props.items.cookedtime).format("DD/MM hh:mm A")}, 
                                            <strong> Food Expiry Time : </strong>
                                            {moment(props.items.expirytime).format("DD/MM hh:mm A")}
                                        </p>

                                        <p>
                                            <strong>Food Address : </strong>
                                            {props.items.address}, {props.items.city}, {props.items.state}
                                        </p>

                                        {checkId() && (
                                            <button 
                                                type="button" 
                                                className="btn btn-danger mt-2" 
                                                onClick={deletefood}
                                            >
                                                Delete Food
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container pb-5 mb-5"/>
        </div>
    );
}

export default ViewFood;
