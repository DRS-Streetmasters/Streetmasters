<script setup>
import { useI18n } from 'vue-i18n'
import PolicyLayout from '../../components/layout/PolicyLayout.vue'
import { policyTitle } from '../../data/policies'

const { locale } = useI18n()
</script>

<template>
  <PolicyLayout :title="policyTitle('RefundPolicy', locale)">
    <!-- NL: verbatim copy of the Shopify policy. EN: translation, not legally reviewed. -->
    <div v-if="locale === 'nl'">
      <p>We hanteren een retourbeleid van 14 dagen. Dit betekent dat je na ontvangst van je artikel 14 dagen de tijd hebt om een retour aan te vragen.<br><br>Om in aanmerking te komen voor een retour, moet je artikel in dezelfde staat zijn als je het hebt ontvangen, ongebruikt, met labels, en in de originele verpakking. Je hebt ook de bon of het aankoopbewijs nodig. <br><br>Om een retour te starten, kun je contact met ons opnemen via <a href="mailto:info@streetmasters.be">info@streetmasters.be</a>. Let op: retouren moeten naar het volgende adres worden gestuurd: [Rafnusstraat 43B 3530 Houthalen-Helchteren, België] <br><br>Als je retour is geaccepteerd, sturen we je een retour verzendlabel, met instructies over hoe en waar je het pakket moet sturen. Artikelen die naar ons worden teruggestuurd zonder dat er een retour is aangevraagd, worden niet geaccepteerd. <br><br>Voor vragen over retourneren kun je altijd contact met ons opnemen via <a href="mailto:info@streetmasters.be">info@streetmasters.be</a>. <br></p>
      <p><br></p>
      <p><strong>Schade en problemen</strong><br>Inspecteer je bestelling bij ontvangst en neem onmiddellijk contact met ons op als het artikel defect of beschadigd is of als je het verkeerde artikel hebt ontvangen. Dan kunnen wij het probleem evalueren en het voor je oplossen.</p>
      <p><br></p>
      <p><strong>Uitzonderingen/artikelen die niet mogen worden geretourneerd</strong> <br>Bepaalde soorten artikelen mogen niet worden geretourneerd, zoals bederfelijke goederen (bv. voedingsmiddelen, bloemen of planten), aangepaste producten (bv. speciale bestellingen of gepersonaliseerde artikelen). We accepteren ook geen retouren van gevaarlijke materialen, ontvlambare vloeistoffen of gassen. Neem contact op als je vragen of zorgen hebt over jouw specifieke artikel. <br><br>Artikelen in de uitverkoop of cadeaubonnen kunnen helaas niet worden geretourneerd.</p>
      <p><br></p>
      <p><strong>Omruilen</strong> <br>De snelste manier om het gewenste artikel te krijgen is het artikel dat je hebt te retourneren en het nieuwe artikel apart te kopen als de retour eenmaal is geaccepteerd.</p>
      <p><br></p>
      <p><strong>Wettelijke bedenktermijn van 14 dagen in de EU</strong> <br>Onverminderd het bovenstaande heb je, als de goederen naar de Europese Unie worden verzonden, het recht om je bestelling binnen 14 dagen te annuleren of te retourneren, om welke reden dan ook en zonder opgave van redenen. Net als hierboven moet je artikel zich in dezelfde staat bevinden als waarin je het hebt ontvangen, niet gedragen of ongebruikt, met labels en in de originele verpakking. Je hebt ook een bon of het aankoopbewijs nodig.</p>
      <p><br></p>
      <p><strong>Terugbetaling</strong> <br>Wanneer we je retour hebben ontvangen en geïnspecteerd, krijg je hier melding van en laten we je ook weten of de retour is goedgekeurd. Bij goedkeuring word je automatisch binnen 30 werkdagen terugbetaald via de oorspronkelijke betaalmethode. Vergeet niet dat het enige tijd kan duren voordat de bank of creditcardmaatschappij de terugbetaling heeft verwerkt en gestort. <br>Neem contact met ons op via info@streetmasters.be als het meer dan 30 werkdagen geleden is dat we je retour hebben goedgekeurd.</p>
    </div>
    <div v-else>
      <p>We have a 14-day return policy, which means you have 14 days after receiving your item to request a return.<br><br>To be eligible for a return, your item must be in the same condition that you received it, unused, with tags, and in its original packaging. You'll also need the receipt or proof of purchase. <br><br>To start a return, you can contact us at <a href="mailto:info@streetmasters.be">info@streetmasters.be</a>. Please note that returns must be sent to the following address: [Rafnusstraat 43B 3530 Houthalen-Helchteren, Belgium] <br><br>If your return is accepted, we will send you a return shipping label, with instructions on how and where to send your package. Items sent back to us without first requesting a return will not be accepted. <br><br>You can always contact us for any return question at <a href="mailto:info@streetmasters.be">info@streetmasters.be</a>. <br></p>
      <p><br></p>
      <p><strong>Damages and issues</strong><br>Please inspect your order upon reception and contact us immediately if the item is defective, damaged, or if you receive the wrong item, so that we can evaluate the issue and make it right.</p>
      <p><br></p>
      <p><strong>Exceptions / non-returnable items</strong> <br>Certain types of items cannot be returned, like perishable goods (such as food, flowers, or plants), custom products (such as special orders or personalized items). We also do not accept returns for hazardous materials, flammable liquids, or gases. Please get in touch if you have questions or concerns about your specific item. <br><br>Unfortunately, we cannot accept returns on sale items or gift cards.</p>
      <p><br></p>
      <p><strong>Exchanges</strong> <br>The fastest way to ensure you get what you want is to return the item you have, and once the return is accepted, make a separate purchase for the new item.</p>
      <p><br></p>
      <p><strong>European Union 14-day cooling-off period</strong> <br>Notwithstanding the above, if the merchandise is being shipped into the European Union, you have the right to cancel or return your order within 14 days, for any reason and without a justification. As above, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging. You'll also need the receipt or proof of purchase.</p>
      <p><br></p>
      <p><strong>Refunds</strong> <br>We will notify you once we have received and inspected your return, and let you know if the refund was approved or not. If approved, you'll be automatically refunded within 30 working days to your original payment method. Please remember it can take some time for your bank or credit card company to process and post the refund too. <br>Contact us at info@streetmasters.be if more than 30 working days have passed since we approved your return.</p>
    </div>
  </PolicyLayout>
</template>
