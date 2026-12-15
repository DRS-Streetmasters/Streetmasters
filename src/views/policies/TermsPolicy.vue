<script setup>
import { useI18n } from 'vue-i18n'
import PolicyLayout from '../../components/layout/PolicyLayout.vue'
import { policyTitle } from '../../data/policies'

const { locale } = useI18n()
</script>

<template>
  <PolicyLayout :title="policyTitle('TermsPolicy', locale)">
    <!-- NL: verbatim copy of the Shopify policy. EN: translation, not legally reviewed. -->
    <div v-if="locale === 'nl'">
      <p><strong>1. Identiteit van de verkoper</strong><br><br>Streetmasters<br><br>Maatschappelijke zetel: Rafnusstraat 43B 3530 Houthalen-Helchteren<br><br>Ondernemingsnummer (KBO): BE0753461752<br><br>BTW-nummer: BE0753461752<br><br>E-mailadres: info@streetmasters.be<br><br>Telefoonnummer: +32 469 43 87 02</p>
      <p><strong>2. Toepasselijkheid</strong><br><br>Deze algemene voorwaarden zijn van toepassing op elk aanbod van de verkoper en op elke tot stand gekomen overeenkomst op afstand tussen Streetmasters en de consument via onze webshop.</p>
      <p><strong>3. Aanbod en bestellingen</strong><br><br>Alle aanbiedingen op de webshop zijn vrijblijvend en zolang de voorraad strekt. De overeenkomst komt tot stand op het moment van aanvaarding door de consument van het aanbod en het voldoen aan de gestelde voorwaarden (o.a. betaling).</p>
      <p><strong>4. Prijzen</strong><br><br>Alle vermelde prijzen zijn inclusief btw, maar exclusief eventuele verzendkosten, tenzij anders vermeld. Eventuele verzendkosten worden duidelijk vermeld voor de aankoop wordt afgerond.</p>
      <p><strong>5. Betaling</strong><br><br>Betaling gebeurt via de aangeboden betaalmethodes op de webshop (bijvoorbeeld Bancontact, kredietkaart, PayPal, overschrijving). De bestelling wordt pas verwerkt na ontvangst van de betaling.</p>
      <p><strong>6. Levering</strong><br><br>Wij leveren binnen België en Nederland zoals vermeld op de webshop. De standaardlevertermijn bedraagt 1-3 werkdagen na ontvangst van betaling.<br><br>Streetmasters is niet aansprakelijk voor vertragingen bij de vervoerder.</p>
      <p><strong>7. Herroepingsrecht (consumenten)</strong><br><br>De consument heeft het recht om binnen 14 dagen na levering de overeenkomst zonder opgave van redenen te herroepen.<br><br>Om dit recht uit te oefenen, moet de consument de verkoper via een ondubbelzinnige verklaring op de hoogte stellen (bv. via e-mail).<br><br>Na herroeping moet de consument de producten binnen 14 dagen terugsturen. De kosten van retour zijn ten laste van de consument.<br><br>Producten die geopend of gebruikt zijn (zoals geopende verpakkingen van geurtjes of poetsproducten) komen niet in aanmerking voor retour, omwille van hygiëne en gebruikssporen.</p>
      <p><strong>8. Garantie en klachten</strong><br><br>De wettelijke garantie van 2 jaar is van toepassing op alle producten bij consumentenkoop.<br><br>Klachten moeten binnen redelijke termijn na ontdekking worden gemeld via e-mail, met duidelijke omschrijving van het probleem en eventueel foto's.</p>
      <p><strong>9. Aansprakelijkheid</strong><br><br>Streetmasters is niet aansprakelijk voor indirecte schade of gevolgschade. De aansprakelijkheid is beperkt tot de waarde van de bestelling.</p>
      <p><strong>10. Intellectuele eigendom</strong><br><br>Alle teksten, afbeeldingen, merken en logo’s op de webshop zijn eigendom van Streetmasters of zijn leveranciers en mogen niet zonder schriftelijke toestemming worden gebruikt.</p>
      <p><strong>11. Geschillen en toepasselijk recht</strong><br><br>Geschillen worden bij voorkeur in der minne geregeld. Indien geen oplossing mogelijk is, is het Belgisch recht van toepassing en zijn de rechtbanken van het arrondissement waar de verkoper gevestigd is bevoegd.</p>
      <p><strong>12. Contactgegevens voor geschillen of herroeping</strong><br><br>Voor herroeping of klachten kan u ons bereiken via:<br><br>E-mail: info@streetmasters.be<br><br>Adres: Rafnusstraat 43B 3530 Houthalen-Helchteren</p>
    </div>
    <div v-else>
      <p><strong>1. Identity of the seller</strong><br><br>Streetmasters<br><br>Registered office: Rafnusstraat 43B 3530 Houthalen-Helchteren<br><br>Company number (KBO): BE0753461752<br><br>VAT number: BE0753461752<br><br>Email address: info@streetmasters.be<br><br>Telephone number: +32 469 43 87 02</p>
      <p><strong>2. Applicability</strong><br><br>These general terms and conditions apply to every offer made by the seller and to every distance contract concluded between Streetmasters and the consumer through our webshop.</p>
      <p><strong>3. Offer and orders</strong><br><br>All offers on the webshop are non-binding and valid while stocks last. The contract is concluded at the moment the consumer accepts the offer and meets the stated conditions (including payment).</p>
      <p><strong>4. Prices</strong><br><br>All stated prices include VAT but exclude any shipping costs, unless stated otherwise. Any shipping costs are clearly stated before the purchase is completed.</p>
      <p><strong>5. Payment</strong><br><br>Payment is made using the payment methods offered on the webshop (for example Bancontact, credit card, PayPal, bank transfer). The order is only processed after payment has been received.</p>
      <p><strong>6. Delivery</strong><br><br>We deliver within Belgium and the Netherlands as stated on the webshop. The standard delivery time is 1-3 working days after receipt of payment.<br><br>Streetmasters is not liable for delays caused by the carrier.</p>
      <p><strong>7. Right of withdrawal (consumers)</strong><br><br>The consumer has the right to withdraw from the contract within 14 days after delivery, without giving any reason.<br><br>To exercise this right, the consumer must inform the seller by means of an unambiguous statement (e.g. by email).<br><br>After withdrawal, the consumer must return the products within 14 days. The costs of returning are borne by the consumer.<br><br>Products that have been opened or used (such as opened packaging of air fresheners or cleaning products) are not eligible for return, for reasons of hygiene and signs of use.</p>
      <p><strong>8. Warranty and complaints</strong><br><br>The legal 2-year warranty applies to all products in consumer purchases.<br><br>Complaints must be reported by email within a reasonable period after discovery, with a clear description of the problem and, if applicable, photos.</p>
      <p><strong>9. Liability</strong><br><br>Streetmasters is not liable for indirect or consequential damage. Liability is limited to the value of the order.</p>
      <p><strong>10. Intellectual property</strong><br><br>All texts, images, brands and logos on the webshop are the property of Streetmasters or its suppliers and may not be used without written permission.</p>
      <p><strong>11. Disputes and applicable law</strong><br><br>Disputes are preferably settled amicably. If no solution is possible, Belgian law applies and the courts of the district where the seller is established have jurisdiction.</p>
      <p><strong>12. Contact details for disputes or withdrawal</strong><br><br>For withdrawal or complaints you can reach us via:<br><br>Email: info@streetmasters.be<br><br>Address: Rafnusstraat 43B 3530 Houthalen-Helchteren</p>
    </div>
  </PolicyLayout>
</template>
