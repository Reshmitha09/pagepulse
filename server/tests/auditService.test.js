const auditWebsite = require("../services/auditService");
const nock = require("nock");


describe("PagePulse Audit Service Tests", () => {


    test("should analyze HTML website successfully", async () => {


        nock("https://test.com")
        .get("/")
        .reply(
            200,
            `
            <html>
            <head>
                <title>Test Website</title>

                <meta name="description"
                content="Testing website">

            </head>

            <body>

                <h1>Hello World</h1>

                <img src="image.jpg">

                <p>
                This is sample website content
                for testing PagePulse parser
                </p>

            </body>

            </html>
            `,
            {
                "content-type":"text/html"
            }
        );


        const result =
        await auditWebsite(
            "https://test.com"
        );


        expect(result.status)
        .toBe(200);


        expect(result.title)
        .toBe("Test Website");


        expect(result.h1Count)
        .toBe(1);


    });





    test("should reject invalid URL", async () => {


        await expect(

            auditWebsite(
                "hello123"
            )

        )
        .rejects
        .toThrow(
            "Invalid URL format"
        );


    });





    test("should reject non HTML response", async () => {


        nock("https://test.com")
        .get("/image")
        .reply(
            200,
            "image data",
            {
                "content-type":"image/png"
            }
        );


        await expect(

            auditWebsite(
                "https://test.com/image"
            )

        )
        .rejects
        .toThrow(
            "URL does not contain HTML content"
        );


    });


});