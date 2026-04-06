const{test,expect}=require('@playwright/test')
const { console } = require('inspector')
const { connected } = require('process')
var userid;
test('Get User',async({request})=>{

    const response=await request.get('https://reqres.in/api/users?page=2')

    console.log(await response.json())
expect(response.status()).toBe(200)

})

test.only('Create User',async({request})=>{

    const resp=await request.post('https://reqres.in/api/users',
{
    data:{

        "name":"Ravi",
        "job":"Automation"
    },

    headers:{
        "Accept":"Appliaction/json"
    }
}


    )

    console.log(resp.json())
    expect(resp.status()).toBe(201)
    var res= await resp.json()
    res.id
})

test('Update User',async({request})=>{



    
})

test('Delete User',async({request})=>{


    
})