const Payment = () => {
  return (
    <div className="payment">
        <h1>Payment</h1>
        <form>
            <h2>Payment Details</h2>
            <div className="inputfield">
                <input type="text" placeholder="" name="name" />
                <label htmlFor="">Name</label>
            </div>
            <div className="inputfield">
                <input type="text" placeholder=" "/>
                <label>OPD no.</label>
            </div>
            <div className="inputfield">
                <input type="number" placeholder=" "/>
                <label>Phone No.</label>
            </div>
            <div className="inputfield">
                <input type="number"  placeholder=""/>
                <label>Consultation Fee</label>
            </div>
            <div className="inputfield">
                <input type="number" placeholder=""/>
                <label>Medicine Charges</label>
            </div>
            <div className="inputfield">
                <input type="number" placeholder=""/>
                <label>Lab/ Test Charges</label>
            </div>
            <div className="inputfield">
                <input type="number" placeholder=""/>
                <label>Other Charges</label>
            </div>
            <div className="inputfield">
                <input type="number" placeholder=""/>
                <label>Paid Amount Today</label>
            </div>
            <div className="selectfield">
                <label htmlFor="">Discount Type</label>
                <select name="" id="">
                    <option>Type</option>
                    <option value="inrupee">In Rupee</option>
                    <option value="percentage">In Percentage</option>
                </select>
            </div>
            <div className="inputfield">
                <input type="number" placeholder=""/>
                <label htmlFor="">Discount Amount</label>
            </div>
            
            <div className="selectfield">
                <label>Payment Method</label>
                <select name="" id="">
                    <option value="">Payment method</option>
                    <option value="Cash">Cash</option>
                    <option value="UPI">UPI</option>
                    <option value="Swipe Machine">Swipe Machine</option>
                </select>
            </div>
            <div className="inputfield">
                <input type="date" />
                <label htmlFor="">Next Payment</label>
            </div>
            <div className="fullwidth totals">
                <p>Due Amount: ₹</p>
                <p>Total Amount: ₹</p>    
            </div>
            <div className="btn-grp fullwidth">
                <button>Submit</button>
                <button>Reset</button>
            </div>
        </form>
    </div>
  )
}

export default Payment