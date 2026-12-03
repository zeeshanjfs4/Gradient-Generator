// Style your elements here
import styled from 'styled-components'

export const GradientGeneratorContainer = styled.div`
  min-height: 100vh;
  background-image: linear-gradient(
    ${props => props.gradientValue}
  );
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
`

export const ResponsiveContainer = styled.div`
  width: 100%;
  max-width: 900px;
  text-align: center;
`

export const Heading = styled.h1`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 35px;

  @media screen and (min-width: 768px) {
    font-size: 40px;
  }
`

export const DirectionsDescription = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 20px;
`

export const GradientDirectionList = styled.ul`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;

  padding: 0;
  margin: 0 0 35px;

  list-style-type: none;
  gap: 12px;
`

export const ColorsPickersDescription = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 20px;
`

export const ColorPickerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 25px;
  margin-bottom: 35px;
`

export const CustomInputAndColorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`

export const ColorValue = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 500;
  margin: 0;
`

export const ColorInput = styled.input`
  width: 80px;
  height: 45px;
  padding: 0;
  border: none;
  background-color: transparent;
  cursor: pointer;
`

export const GenerateButton = styled.button`
  background-color: #ffffff;
  color: #334155;

  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 600;

  border: none;
  border-radius: 6px;

  padding: 12px 25px;

  cursor: pointer;
  outline: none;

  &:hover {
    opacity: 0.9;
  }
`
