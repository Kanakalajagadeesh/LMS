function generateTable({data = []}){
    let tableCols = null
    let tableRows = null
    

    if(data?.length > 0){
        console.log("Employee request creating tbleCols")
        tableCols = Object.keys(data[0])
        .filter(key => {
            return key
        })
        .map(header => {
        return {
            field: header, headerName: header, width: 100
        }
        }) 

        tableRows = data.map(item => item)
    }

    return {tableCols, tableRows}
}

export default generateTable;