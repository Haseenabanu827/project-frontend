/* eslint-disable jsx-a11y/img-redundant-alt */
/* eslint-disable no-unused-vars */
import React, { useState, useContext } from 'react';
import { Spinner, Button, Modal } from 'react-bootstrap';
import { useNavigate } from "react-router-dom";
import { useHttpClient } from '../hooks/http-hook';
import moment from 'moment';
import { AuthContext } from "../context/auth-context";
import { BASE_API_URL } from '../api/api';

const DisplayDetailUserDonFood = props => {
    const auth = useContext(AuthContext);
    const [show, setShow] = useState(false);
    const [rejmessage, setRejMessage] = useState("");
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const { sendRequest } = useHttpClient();
    const navigate = useNavigate();

    let foodId;
    if (props.items.food.status === false) foodId = props.items.recdetail.foodId;
    else props.items.receiver = true;

    const print = props.items.receiver === true;

    const reject = async () => {
        try {
            await sendRequest(
                `${BASE_API_URL}/cancelledfood`,
                'POST',
                JSON.stringify({ foodId, rejmessage }),
                { 'Content-Type': 'application/json', Authorization: 'Bearer ' + auth.token }
            );
            navigate('/reqforfood');
        } catch (err) {
            console.error(err);
        }
    };

    const accept = async () => {
        try {
            await sendRequest(
                `${BASE_API_URL}/receivedfood`,
                'POST',
                JSON.stringify({ foodId }),
                { 'Content-Type': 'application/json', Authorization: 'Bearer ' + auth.token }
            );
            navigate('/userdonfood');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            {/* Food Information */}
            <div className="container card mt-5 mb-5">
                <div className="row my-2">
                    <div className="col-lg-4 order-lg-1 text-center mt-4">
                        <div className="container mt-3">
                            <img src={props.items.food.Url} className="mx-auto img-fluid img-circle d-block" alt="avatar" />
                        </div>
                        <h3 className="mt-2">{props.items.food.name}</h3>
                    </div>
                    <div className="col-lg-8 order-lg-2 mt-3">
                        <div className="tab-content py-4">
                            <div className="tab-pane active" id="viewprofile">
                                <div className="row">
                                    <div className="col-md-12">
                                        <p><strong>Food Name:</strong> {props.items.food.name}</p>
                                        <p><strong>Function Name:</strong> {props.items.food.funcname}</p>
                                        <p><strong>Food Type:</strong> {props.items.food.foodtype}</p>
                                        <p><strong>Food Description:</strong> {props.items.food.description}</p>
                                        <p><strong>Donator Contact No:</strong> {props.items.food.mobile}</p>
                                        <p><strong>Food Quality:</strong> {props.items.food.quality}, <strong>Quantity:</strong> {props.items.food.quantity}</p>
                                        <p>
                                            <strong>Cooked Time:</strong> {moment(props.items.food.cookedtime).format("DD/MM hh:mm A")}, 
                                            <strong> Expiry Time:</strong> {moment(props.items.food.expirytime).format("DD/MM hh:mm A")}
                                        </p>
                                        <p><strong>Address:</strong> {props.items.food.address}, {props.items.food.city}, {props.items.food.state}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <hr />

            {print ? (
                <div className="mt-5 mb-5 text-center">
                    <h4>
                        <Spinner animation="border" size="sm" className="mb-1" />{' '}
                        <strong>No one has yet requested for this food</strong>{' '}
                        <Spinner animation="border" size="sm" className="mb-1" />
                    </h4>
                </div>
            ) : (
                <div>
                    {props.items.food.received ? (
                        <div className="mt-5 mb-5 text-center">
                            <h5>
                                <Spinner animation="grow" size="sm" className="mb-1" />{' '}
                                <strong>Congratulations</strong> Recipient <strong>{props.items.receiver.fullname}</strong> has successfully collected your food{' '}
                                <Spinner animation="grow" size="sm" className="mb-1" />
                            </h5>
                        </div>
                    ) : (
                        <div className="mt-5 mb-5 text-center">
                            <h5>
                                <strong>{props.items.receiver.fullname}</strong> has requested to receive this food. Kindly update status
                            </h5>
                            <Button variant="primary" onClick={accept}>Collected</Button>{' '}
                            <Button variant="danger" onClick={handleShow}>Find another receiver</Button>

                            <Modal show={show} onHide={handleClose}>
                                <Modal.Header closeButton>
                                    <Modal.Title>Why food wasn't collected by receiver?</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>
                                    <textarea
                                        id="rejmess"
                                        name="rejmess"
                                        rows="3"
                                        cols="62"
                                        value={rejmessage}
                                        onChange={(e) => setRejMessage(e.target.value)}
                                        required
                                    />
                                </Modal.Body>
                                <Modal.Footer>
                                    <Button variant="primary" onClick={handleClose}>Close</Button>
                                    <Button variant="danger" onClick={reject}>Send</Button>
                                </Modal.Footer>
                            </Modal>
                        </div>
                    )}
                </div>
            )}

            <hr />

            {/* Donor & Receiver Information */}
            {!print && !props.items.food.status && (
                <div className="row mt-5">
                    <div className="col-2 text-center"></div>

                    <div className="col-3 card mb-5">
                        <h3 className="text-danger text-center mt-4 mb-4">Donor Information</h3>
                        <p className="text-center"><img src={props.items.donator.Url} alt="Donor" style={{ width: 200, height: 200 }} /></p>
                        <p><strong>FullName:</strong> {props.items.donator.fullname}</p>
                        <p><strong>Email:</strong> {props.items.donator.email}</p>
                        <p><strong>Contact No:</strong> {props.items.donator.mobile}</p>
                        <p><strong>Gender:</strong> {props.items.donator.gender}</p>
                        <p><strong>Type:</strong> {props.items.donator.type}</p>
                        <p><strong>Address:</strong> {props.items.donator.city}, {props.items.donator.state}</p>
                    </div>

                    <div className="col-2 text-center"></div>

                    <div className="col-3 card mb-5">
                        <h3 className="text-danger text-center mt-4 mb-4">Recipient Information</h3>
                        <p className="text-center"><img src={props.items.receiver.Url} alt="Receiver" style={{ width: 200, height: 200 }} /></p>
                        <p><strong>FullName:</strong> {props.items.receiver.fullname}</p>
                        <p><strong>Email:</strong> {props.items.receiver.email}</p>
                        <p><strong>Contact No:</strong> {props.items.receiver.mobile}</p>
                        <p><strong>Gender:</strong> {props.items.receiver.gender}</p>
                        <p><strong>Type:</strong> {props.items.receiver.type}</p>
                        <p><strong>Address:</strong> {props.items.receiver.city}, {props.items.receiver.state}</p>
                    </div>

                    <div className="col-2 text-center"></div>
                </div>
            )}
        </div>
    );
};

export default DisplayDetailUserDonFood;
