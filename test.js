const assert = require("assert");

try{
    assert.strictEqual(1 + 1, 2);
    console.log("Test Passed!");
}catch(error){
    console.log("Test Failed");
    process.exit(1);
}