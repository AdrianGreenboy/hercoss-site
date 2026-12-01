library ieee;
use ieee.std_logic_1164.all;

entity tb_half_adder is
end entity tb_half_adder;

architecture sim of tb_half_adder is
  signal a, b, sum, carry : std_logic := '0';

  type row_t is record
    a, b, sum, carry : std_logic;
  end record;
  type table_t is array (natural range <>) of row_t;
  constant truth : table_t := (
    ('0', '0', '0', '0'),
    ('0', '1', '1', '0'),
    ('1', '0', '1', '0'),
    ('1', '1', '0', '1'));
begin
  dut : entity work.half_adder
    port map (a => a, b => b, sum => sum, carry => carry);

  stimulus : process
    variable errors : natural := 0;
  begin
    for i in truth'range loop
      a <= truth(i).a;
      b <= truth(i).b;
      wait for 10 ns;
      if sum /= truth(i).sum or carry /= truth(i).carry then
        report "mismatch at row " & integer'image(i) severity error;
        errors := errors + 1;
      end if;
    end loop;
    if errors = 0 then
      report "PASS: all 4 input combinations checked";
    end if;
    wait;
  end process stimulus;
end architecture sim;
