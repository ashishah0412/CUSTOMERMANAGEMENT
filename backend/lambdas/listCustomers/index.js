import { ScanCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "../../shared/dynamoClient.js";

export const handler = async () => {
  const data = await ddb.send(new ScanCommand({
    TableName: "Customers"
  }));

  return {
    statusCode: 200,
    headers: cors(),
    body: JSON.stringify(data.Items || [])
  };
};

const cors = () => ({
  "Access-Control-Allow-Origin": "*"
});
