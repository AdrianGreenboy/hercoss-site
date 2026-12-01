`timescale 1ns/1ps
module tb_half_adder;
  logic a = 1'b0;
  logic b = 1'b0;
  logic sum, carry;
  logic [3:0] truth [4];    // one row per line: {a, b, sum, carry}
  int errors = 0;

  half_adder dut (.a(a), .b(b), .sum(sum), .carry(carry));

  initial begin
    $dumpfile("tb_half_adder.vcd");
    $dumpvars(0, tb_half_adder);
    truth[0] = 4'b0000;
    truth[1] = 4'b0110;
    truth[2] = 4'b1010;
    truth[3] = 4'b1101;
    for (int i = 0; i < 4; i++) begin
      {a, b} = truth[i][3:2];
      #10;
      assert ({sum, carry} === truth[i][1:0])
        else begin
          $error("mismatch at row %0d", i);
          errors++;
        end
    end
    if (errors == 0) $display("PASS: all 4 input combinations checked");
    $finish;
  end
endmodule
