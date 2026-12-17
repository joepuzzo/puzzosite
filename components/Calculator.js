import React, { useEffect, useMemo } from "react";
import styles from "../styles/Calculator.module.css";
import useGet from "../hooks/useGet";
import {
  Form,
  Input,
  Select,
  useFieldState,
  utils,
  useFieldApi,
} from "informed";

const round = (num) => {
  const number = +num;
  return +number.toFixed(8);
};

const CoinSelector = ({ coins, disabled, selected }) => {
  const coinOptions = useMemo(() => {
    if (coins) {
      return coins.map((coin) => ({ label: coin.name, value: coin.symbol }));
    }
    return [];
  }, [coins]);

  return (
    <>
      <div className={styles.coinRow}>
        <label>Coin</label>
        {selected ? (
          <img
            className={styles.coinSelectorImg}
            src={selected.image_url}
            alt=""
            height="22"
            width="22"
          />
        ) : null}
      </div>
      <Select
        name="coin"
        required
        disabled={disabled}
        options={coinOptions}
        initialValue="ETH"
      />
    </>
  );
};

const CoinPrice = ({ disabled, selected }) => {
  const { formatter, parser } = useMemo(
    () =>
      utils.createIntlNumberFormatter("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 8,
      }),
    []
  );

  const { reset } = useFieldApi("price");

  const defaultPrice = useMemo(() => {
    if (selected) {
      return round(selected.price);
    }
  }, [selected]);

  useEffect(() => {
    reset();
  }, [defaultPrice]);

  return (
    <Input
      field="price"
      label="Price"
      required
      defaultValue={defaultPrice}
      disabled={disabled}
      formatter={formatter}
      parser={parser}
    />
  );
};

const Coins = ({ disabled }) => {
  const { formatter, parser } = useMemo(
    () => utils.createIntlNumberFormatter("en-US"),
    []
  );

  return (
    <Input
      name="coins"
      label="Amount"
      required
      disabled={disabled}
      initialValue="10"
      formatter={formatter}
      parser={parser}
    />
  );
};

const CurrentValue = () => {
  const { formatter, parser } = useMemo(
    () =>
      utils.createIntlNumberFormatter("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 8,
      }),
    []
  );

  const { value: price } = useFieldState("price");
  const { value: coins } = useFieldState("coins");
  const { setValue } = useFieldApi("value");

  useEffect(() => {
    if (coins && price) {
      setValue(round(price * coins));
    }
  }, [price, coins]);

  return (
    <Input
      name="value"
      label="Value"
      required
      disabled
      formatter={formatter}
      parser={parser}
    />
  );
};

const CalculatorForm = ({ disabled, coins }) => {
  const { value } = useFieldState("coin") || {};

  const selected = useMemo(() => {
    return coins && coins.find((coin) => coin.symbol === value);
  }, [value, coins]);

  return (
    <>
      <CoinSelector coins={coins} selected={selected} disabled={disabled} />
      <CoinPrice selected={selected} disabled={disabled} />
      <Coins disabled={disabled} />
      <CurrentValue />
    </>
  );
};

const Calculator = () => {
  const { loading, error, data: coins } = useGet({
    url: "/api/prices",
  });

  return (
    <div className={`calculator ${styles.panel}`}>
      {loading ? <p className={styles.formNote}>Fetching live prices…</p> : null}
      {error ? (
        <p className={styles.formNote}>
          Live prices did not load. The fields below still show how the form
          stays in sync.
        </p>
      ) : null}
      <Form className={styles.calculatorForm}>
        <CalculatorForm disabled={loading} coins={coins} />
      </Form>
    </div>
  );
};

export default Calculator;
