import { UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "../../shared/dynamoClient.js";

export const handler = async (event) => {
  const id = event.pathParameters.id;
  const body = JSON.parse(event.body);

  await ddb.send(new UpdateCommand({
    TableName: "Customers",
    Key: { customerId: id },
    UpdateExpression: "SET #n=:n, email=:e, phone=:p",
    ExpressionAttributeNames: {
      "#n": "name"
    },
    ExpressionAttributeValues: {
      ":n": body.name,
      ":e": body.email,
      ":p": body.phone
    }
  }));

  return {
    statusCode: 200,
    headers: cors(),
    body: JSON.stringify({ message: "Updated" })
  };
};

const cors = () => ({
  "Access-Control-Allow-Origin": "*"
});
