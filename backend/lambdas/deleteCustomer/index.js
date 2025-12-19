import { DeleteCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "../../shared/dynamoClient.js";

export const handler = async (event) => {
  await ddb.send(new DeleteCommand({
    TableName: "Customers",
    Key: { customerId: event.pathParameters.id }
  }));

  return {
    statusCode: 204,
    headers: cors()
  };
};

const cors = () => ({
  "Access-Control-Allow-Origin": "*"
});
