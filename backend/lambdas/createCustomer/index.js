import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "../../shared/dynamoClient.js";
import crypto from "crypto";
const uuid = () => crypto.randomUUID();


export const handler = async (event) => {
  const body = JSON.parse(event.body);

  const item = {
    customerId: uuid(),
    name: body.name,
    email: body.email,
    phone: body.phone,
    createdAt: new Date().toISOString()
  };

  await ddb.send(new PutCommand({
    TableName: "Customers",
    Item: item
  }));

  return response(201, item);
};

const response = (statusCode, body) => ({
  statusCode,
  headers: cors(),
  body: JSON.stringify(body)
});

const cors = () => ({
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "*"
});
