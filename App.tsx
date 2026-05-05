import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Header from './Components/header/Header';
import Menu from './Components/menuBar/Menu';
import Body from './Components/body/Body';
import Services from './Components/service/Services';
import Design from './Components/designs/Design';
import Team from './Components/team/Team';
import Gallery from './Components/gallery/Gallery';
import Commands from './Components/Command/Commands';
import ContactUs from './Components/contact/ContactUs';
import Footer from './Components/footer/Footer';
import { useRef } from 'react';


export default function App() {

  const scrollRef = useRef<ScrollView>(null);

  const goTop = ()=>{
    scrollRef.current?.scrollTo({
      y:0,
      animated: true,
    })
  }

  return (
    <ScrollView style={styles.container} ref={scrollRef}>
      <StatusBar style="auto" />
      <Header/>
      <Menu/>
      <Body/>
      <Services/>
      <Design/>
      <Team/>
      <Gallery/>
      <Commands/>
      <ContactUs/>
      <Footer goTop={goTop}/>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
