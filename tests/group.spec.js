const {test,expect}=require('@playwright/test')


test.beforeAll(async()=>{

    console.log('this is beforeAll...')
})

test.afterAll(async()=>{

    console.log('this is AfterAll...')
})

test.beforeEach(async()=>{

    console.log('this is BeforeEach...')
})

test.afterEach(async()=>{

    console.log('this is AfterEach...')
})

test.describe.skip('Group1',()=>{


test('test1',async({page})=>{

console.log('this test1...')


})

test('test2',async({page})=>{

console.log('this test2...')

})



})

test.describe('Group2',()=>{

test('test3',async({page})=>{

console.log('this test3...')


})

test('test4',async({page})=>{

console.log('this test4...')


})

})

