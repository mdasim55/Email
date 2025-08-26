import { db } from "./server/db";

await db.user.create({
    data: {
        emailAddress: 'alexrider555555@gmail.com',
        firstName: 'alex',
        lastName: 'rider',
    }
})
console.log('done');