import axios from 'axios';
import React, { useEffect, useState } from 'react'


function Pagination() {
    const [tableData, setTableData] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);


    const rowsPerPage = 10;
    const indexOfLastItem = currentPage * rowsPerPage;
    const indexOfFirstItem = indexOfLastItem - rowsPerPage;

    const currentItems = tableData?.users?.slice(indexOfFirstItem,indexOfLastItem) || [];
    const totalPages = Math.ceil((tableData?.total || 0)/rowsPerPage);

    const handlePrev = () => {
        setCurrentPage((prev) => Math.max(prev-1,1)); /* Math.max(a, b) donon me jo bara maximum number ho -> wo return karta ha is case me max(0,1) → 1 ha means page kabhi 1 say neechey nai jai ga */
    }

    const handleNext = () => {
        setCurrentPage((prev) => Math.min(prev+1,totalPages)); /* Math.min(a, b) donon me jo choota (minimum) number ho wo return karta ha is case me min(21,22) -> 22 exist hi nai karta is liyeye min hamar 21 aye ga or is say zaida nai jai ga hamara page */
    }

    const handlePageClick = (pageNumber) => {
        setCurrentPage(pageNumber);
    }

    

    useEffect(()=>{
        axios.get('https://dummyjson.com/users?limit=0')
        .then((response) => {
            console.log(response.data);
            setTableData(response?.data);
            setLoading(false);
        })
        .catch((error)=>{
            console.log("Error fetching data "+error);
            setLoading(false);
        })
    },[]);


    if(loading){
        return <h1 className='center'>Loading data........</h1>;
    }

    
  return (
    <div>
        <table className='table'> 
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Gender</th>
                    </tr>
                </thead>
                <tbody>
                    {currentItems.map((value,index) => (
                        <tr key={index}>
                            <td>{value.firstName}</td>
                            <td>{value.email}</td>
                            <td>{value.gender}</td>
                        </tr>
                    ))}
                </tbody>
        </table>
        <div className='pagination'>
            <button onClick={handlePrev} disabled={currentPage === 1}>Prev</button>
            {Array.from({length:totalPages}, (_,index) => ( /* (_, index) => ... kya hai?  is Function ki two parameters hotey hein  (value, index) lekin mene likha (_, index)  _ underscore ka matlab  value ignore karrahey hein , index matlab 0,1,2,3,4 Result me JSX array hota ha */
                <button onClick={() => handlePageClick(index+1)} className={currentPage === index+1 ? "active" : ""}>{index+1}</button>
            ))}
            <button onClick={handleNext} disabled={currentPage ===  totalPages}>Next</button>
        </div>
    </div>
  )
}

export default Pagination

