import { GetServerSideProps } from 'next'
import Calculator from '../components/Calculator'

export default function CalculatorPage() {
  return <Calculator />
}

export const getServerSideProps: GetServerSideProps = async () => {
  return {
    props: {
      isCalculator: true,
    },
  }
}