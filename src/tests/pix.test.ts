import request from "supertest";
import app from "../app";

describe("Pix API", () => {
  it("should return 401 without token", async () => {
    const response = await request(app.callback())
      .post("/pix/query")
      .send({
        pixKey: "teste@pix.com"
      });

    expect(response.status).toBe(401);
  });

  it("should return 200 for valid pix key", async () => {
    const response = await request(app.callback())
      .post("/pix/query")
      .set("Authorization", "Bearer token-george")
      .send({
        pixKey: "teste@pix.com"
      });

    expect(response.status).toBe(200);
  });

  it("should consume token when pix key is invalid", async () => {
    const response = await request(app.callback())
      .post("/pix/query")
      .set("Authorization", "Bearer token-george")
      .send({
        pixKey: "erro@pix.com"
      });

    expect(response.status).toBe(404);
  });
});