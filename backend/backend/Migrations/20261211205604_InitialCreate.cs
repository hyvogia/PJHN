using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace backend.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Client",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Email = table.Column<string>(type: "text", nullable: false),
                    Phone = table.Column<string>(type: "text", nullable: false),
                    Address = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Client", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "ShippingMark",
                columns: table => new
                {
                    ID = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    CartonNumber = table.Column<int>(type: "integer", nullable: false),
                    BuyerCartonNumber = table.Column<int>(type: "integer", nullable: false),
                    StylePPJ = table.Column<string>(type: "text", nullable: false),
                    Brand = table.Column<string>(type: "text", nullable: false),
                    Description = table.Column<string>(type: "text", nullable: false),
                    Fab = table.Column<string>(type: "text", nullable: false),
                    ColorName = table.Column<string>(type: "text", nullable: false),
                    Col000 = table.Column<int>(type: "integer", nullable: false),
                    Col00 = table.Column<int>(type: "integer", nullable: false),
                    Col0 = table.Column<int>(type: "integer", nullable: false),
                    Col1 = table.Column<int>(type: "integer", nullable: false),
                    Col2 = table.Column<int>(type: "integer", nullable: false),
                    Col3 = table.Column<int>(type: "integer", nullable: false),
                    Col4 = table.Column<int>(type: "integer", nullable: false),
                    Col5 = table.Column<int>(type: "integer", nullable: false),
                    Col6 = table.Column<int>(type: "integer", nullable: false),
                    Col7 = table.Column<int>(type: "integer", nullable: false),
                    Col8 = table.Column<int>(type: "integer", nullable: false),
                    Col9 = table.Column<int>(type: "integer", nullable: false),
                    Col10 = table.Column<int>(type: "integer", nullable: false),
                    Col11 = table.Column<int>(type: "integer", nullable: false),
                    Col12 = table.Column<int>(type: "integer", nullable: false),
                    Col13 = table.Column<int>(type: "integer", nullable: false),
                    Col14 = table.Column<int>(type: "integer", nullable: false),
                    Col15 = table.Column<int>(type: "integer", nullable: false),
                    Col16 = table.Column<int>(type: "integer", nullable: false),
                    Col17 = table.Column<int>(type: "integer", nullable: false),
                    Col18 = table.Column<int>(type: "integer", nullable: false),
                    Col19 = table.Column<int>(type: "integer", nullable: false),
                    Col20 = table.Column<int>(type: "integer", nullable: false),
                    Col21 = table.Column<int>(type: "integer", nullable: false),
                    Col22 = table.Column<int>(type: "integer", nullable: false),
                    Col23 = table.Column<int>(type: "integer", nullable: false),
                    Col24 = table.Column<int>(type: "integer", nullable: false),
                    Col25 = table.Column<int>(type: "integer", nullable: false),
                    Col26 = table.Column<int>(type: "integer", nullable: false),
                    Col27 = table.Column<int>(type: "integer", nullable: false),
                    Col28 = table.Column<int>(type: "integer", nullable: false),
                    Col29 = table.Column<int>(type: "integer", nullable: false),
                    Col30 = table.Column<int>(type: "integer", nullable: false),
                    Col31 = table.Column<int>(type: "integer", nullable: false),
                    Col32 = table.Column<int>(type: "integer", nullable: false),
                    Col33 = table.Column<int>(type: "integer", nullable: false),
                    Col34 = table.Column<int>(type: "integer", nullable: false),
                    Col35 = table.Column<int>(type: "integer", nullable: false),
                    Col36 = table.Column<int>(type: "integer", nullable: false),
                    Col37 = table.Column<int>(type: "integer", nullable: false),
                    Col38 = table.Column<int>(type: "integer", nullable: false),
                    Col39 = table.Column<int>(type: "integer", nullable: false),
                    Col40 = table.Column<int>(type: "integer", nullable: false),
                    Col41 = table.Column<int>(type: "integer", nullable: false),
                    Col42 = table.Column<int>(type: "integer", nullable: false),
                    Col43 = table.Column<int>(type: "integer", nullable: false),
                    Col44 = table.Column<int>(type: "integer", nullable: false),
                    Col45 = table.Column<int>(type: "integer", nullable: false),
                    Col46 = table.Column<int>(type: "integer", nullable: false),
                    Col47 = table.Column<int>(type: "integer", nullable: false),
                    Col48 = table.Column<int>(type: "integer", nullable: false),
                    Col49 = table.Column<int>(type: "integer", nullable: false),
                    Col50 = table.Column<int>(type: "integer", nullable: false),
                    Col51 = table.Column<int>(type: "integer", nullable: false),
                    Col52 = table.Column<int>(type: "integer", nullable: false),
                    Col53 = table.Column<int>(type: "integer", nullable: false),
                    Col54 = table.Column<int>(type: "integer", nullable: false),
                    Col55 = table.Column<int>(type: "integer", nullable: false),
                    Col56 = table.Column<int>(type: "integer", nullable: false),
                    Col57 = table.Column<int>(type: "integer", nullable: false),
                    Col58 = table.Column<int>(type: "integer", nullable: false),
                    Col59 = table.Column<int>(type: "integer", nullable: false),
                    Col60 = table.Column<int>(type: "integer", nullable: false),
                    Size2XS = table.Column<int>(type: "integer", nullable: false),
                    SizeXS = table.Column<int>(type: "integer", nullable: false),
                    SizeS = table.Column<int>(type: "integer", nullable: false),
                    SizeM = table.Column<int>(type: "integer", nullable: false),
                    SizeL = table.Column<int>(type: "integer", nullable: false),
                    SizeXL = table.Column<int>(type: "integer", nullable: false),
                    Size2XL = table.Column<int>(type: "integer", nullable: false),
                    Size3XL = table.Column<int>(type: "integer", nullable: false),
                    SizeX = table.Column<int>(type: "integer", nullable: false),
                    SizeX1 = table.Column<int>(type: "integer", nullable: false),
                    SizeX2 = table.Column<int>(type: "integer", nullable: false),
                    SizeX3 = table.Column<int>(type: "integer", nullable: false),
                    SizeLL = table.Column<int>(type: "integer", nullable: false),
                    Size3L = table.Column<int>(type: "integer", nullable: false),
                    Size4L = table.Column<int>(type: "integer", nullable: false),
                    Size5L = table.Column<int>(type: "integer", nullable: false),
                    TotalQuantity = table.Column<int>(type: "integer", nullable: false),
                    CartonQuantity = table.Column<int>(type: "integer", nullable: false),
                    TotalPieces = table.Column<int>(type: "integer", nullable: false),
                    TotalNetWeight = table.Column<double>(type: "double precision", nullable: false),
                    TotalGrossWeight = table.Column<double>(type: "double precision", nullable: false),
                    Dimension = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ShippingMark", x => x.ID);
                });

            migrationBuilder.CreateTable(
                name: "Order",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    ClientId = table.Column<int>(type: "integer", nullable: false),
                    OrderDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    DeliveryDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    Status = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Order", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Order_Client_ClientId",
                        column: x => x.ClientId,
                        principalTable: "Client",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Label",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Name = table.Column<string>(type: "text", nullable: false),
                    Description = table.Column<string>(type: "text", nullable: false),
                    OrderId = table.Column<int>(type: "integer", nullable: false),
                    FilePath = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Label", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Label_Order_OrderId",
                        column: x => x.OrderId,
                        principalTable: "Order",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Shipment",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    OrderId = table.Column<int>(type: "integer", nullable: false),
                    ShippingMark = table.Column<string>(type: "text", nullable: false),
                    ShippedDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Shipment", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Shipment_Order_OrderId",
                        column: x => x.OrderId,
                        principalTable: "Order",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Label_OrderId",
                table: "Label",
                column: "OrderId");

            migrationBuilder.CreateIndex(
                name: "IX_Order_ClientId",
                table: "Order",
                column: "ClientId");

            migrationBuilder.CreateIndex(
                name: "IX_Shipment_OrderId",
                table: "Shipment",
                column: "OrderId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Label");

            migrationBuilder.DropTable(
                name: "Shipment");

            migrationBuilder.DropTable(
                name: "ShippingMark");

            migrationBuilder.DropTable(
                name: "Order");

            migrationBuilder.DropTable(
                name: "Client");
        }
    }
}
