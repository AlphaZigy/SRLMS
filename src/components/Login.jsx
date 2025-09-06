import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { BsBox2Fill, BsXLg } from 'react-icons/bs';

const Login = ({ showModal, handleClose, handleApply, applied }) => {
  return (
    <Modal show={showModal} onHide={handleClose} centered>
      <Modal.Header className="modal-header" closeButton>
        <Modal.Title className="modal-title">Login</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form action="#">
          <div className="row">
            <div className="col-lg-12 mb-3">
              <div className="form-group">
                <label htmlFor="email_address">F</label>
                <input type="text" name="email_address" className="form-control" />
              </div>
            </div>

            <div className="col-lg- mb-3">
              <div className="form-group">
                <label htmlFor="phone_number">Contact No.</label>
                <input type="tel" name="phone_number" className="form-control" />
              </div>
            </div>

            <div className="col-lg-6 mb-3">
              <div className="form-group">
                <label htmlFor="alt_phone_number">Alternative Contact No.</label>
                <input type="tel" name="alt_phone_number" className="form-control" />
              </div>
            </div>

            <div className="col-lg-6 mb-3">
              <div className="form-group">
                <label htmlFor="email_address">Email Address</label>
                <input type="email" name="email_address" className="form-control" />
              </div>
            </div>

            <div className="col-lg-12 mb-3">
              <div className="form-group">
                <label htmlFor="address">Physical Address</label>
                <textarea name="address" className="form-control" rows="3"></textarea>
              </div>
            </div>

            <div className="col-lg-12 mb-3">
              <div className="form-group">
                <label htmlFor="device">Device Purchased:</label>
                <select name="device" className="form-control">
                  <option value="null">...</option>
                </select>
              </div>
            </div>

          </div>
          {applied && (
            <>
                <div className="my-2" style={{color: 'green'}}>
                  Application received. One of our staff will reach out to you shortly.
                </div>
            </>
          )}
        </form>
      </Modal.Body>
      <Modal.Footer>
        <Button className="apply" onClick={handleApply}>
          <BsBox2Fill /> Apply
        </Button>
        <Button className="close-modal" onClick={handleClose}>
          <BsXLg/> Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default Login;
