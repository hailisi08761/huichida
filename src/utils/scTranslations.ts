import { PiLanguage } from '../types/pi';

export interface ScDocumentCopy {
  titleZh: string;
  titleMain: string;
  buyerLabel: string;
  addressLabel: string;
  telLabel: string;
  sellerLabel: string;
  noLabel: string;
  dateLabel: string;
  signedAtLabel: string;
  beneficiaryName: string;
  beneficiaryAccount: string;
  swiftCode: string;
  countryRegion: string;
  beneficiaryAddress: string;
  beneficiaryBank: string;
  beneficiaryBankAddress: string;
  bankCode: string;
  branchCode: string;
  introZh: string;
  introMain: string;
  colModelZh: string;
  colModelMain: string;
  colDescZh: string;
  colDescMain: string;
  colQtyZh: string;
  colQtyMain: string;
  colUnitZh: string;
  colUnitMain: string;
  colTotalZh: string;
  colTotalMain: string;
  portOfLoadingLabel: string;
  finalDestinationLabel: string;
  shippingTermsLabel: string;
  totalPrefixWords: string;
  transportRouteLabel: string;
  modeOfShipmentLabel: string;
  timeOfShipmentLabel: string;
  partialShipmentLabel: string;
  transshipmentLabel: string;
  insuranceLabelZh: string;
  insuranceLabelMain: string;
  allowedText: string;
  notAllowedText: string;
  // Page 2 Clauses 5-10
  clause5Title: string;
  clause5BodyZh: string;
  clause5BodyMain: string;
  clause6Title: string;
  clause6BodyZh: string;
  clause6BodyMain: string;
  clause7Title: string;
  clause7AZh: string;
  clause7AMain1: string;
  clause7AMain2: string;
  clause7BZh: string;
  clause7BMain: string;
  clause8Title: string;
  clause8BodyZh: string;
  clause8BodyMain: string;
  clause9Title: string;
  clause9BodyZh: string;
  clause9BodyMain: string;
  clause10BodyZh: string;
  clause10BodyMain: string;
  buyerSignLabel: string;
  sellerSignLabel: string;
}

export const SC_TRANSLATIONS: Record<PiLanguage, ScDocumentCopy> = {
  en: {
    titleZh: '外  销  合  同',
    titleMain: 'SALES CONTRACT',
    buyerLabel: '买方Buyer：',
    addressLabel: '地址Add:',
    telLabel: '电话Tel：',
    sellerLabel: '卖方Seller:',
    noLabel: '编号No:',
    dateLabel: '日期Date:',
    signedAtLabel: '地点Signed at:',
    beneficiaryName: 'Beneficiary Name：',
    beneficiaryAccount: 'Beneficiary Account Number：',
    swiftCode: 'Swift Code：',
    countryRegion: 'Country/Region：',
    beneficiaryAddress: 'Beneficiary Address：',
    beneficiaryBank: 'Beneficiary Bank：',
    beneficiaryBankAddress: 'Beneficiary Bank Address：',
    bankCode: 'Bank Code：',
    branchCode: 'Branch Code：',
    introZh: '买卖双方同意按下列条款由卖方出售，买方购进下列货物：',
    introMain:
      'The sellers agrees to sell and the buyer agrees to buy the undermentioned goods on the terms and conditions stated below:',
    colModelZh: '型号',
    colModelMain: 'Model',
    colDescZh: '货物名称及规格',
    colDescMain: 'Description&Specification of Goods',
    colQtyZh: '数量',
    colQtyMain: 'Quantity',
    colUnitZh: '单价',
    colUnitMain: 'Unit Price\n(USD)',
    colTotalZh: '金额',
    colTotalMain: 'Total Amount\n(USD)',
    portOfLoadingLabel: '起运港Port of Loading：',
    finalDestinationLabel: '目的港FinalDestination:',
    shippingTermsLabel: '运输条款Shipping Terms：',
    totalPrefixWords: 'Total: SAY',
    transportRouteLabel: '运输路线Transport Route:',
    modeOfShipmentLabel: '运输方式 Mode of shipment :',
    timeOfShipmentLabel: '装运期限Time of shipment:',
    partialShipmentLabel: '分批装运Partial shipment:',
    transshipmentLabel: '转运Transshipment:',
    insuranceLabelZh: '运输保险：',
    insuranceLabelMain: 'Transportation Insurance:',
    allowedText: '允许 ALLOWED',
    notAllowedText: '不允许 NOT ALLOWED',
    clause5Title: '检验 Inspection:',
    clause5BodyZh: '产品技术标准及市场特殊要求',
    clause5BodyMain: 'Technical standard and special market requirements of the product',
    clause6Title:
      '产品技术标准及市场特殊要求 Technical standard and special market requirements of the product',
    clause6BodyZh:
      '对于本公司所指贸易产品的技术标准及市场特殊要求，双方将在本合同或合同附件中予以列明。若未列明，则按中国国家标准执行。',
    clause6BodyMain:
      'With regard to the technical standard and special market requirements of the trading product stated herein, it shall be listed and described in the contract or in the annex, signed by both parties. Otherwise the Chinese national standards (GB in short) shall be applied.',
    clause7Title: '异议索赔 DISCREPANCIES AND CLAIMS:',
    clause7AZh:
      'A. 货物到达目的港后，买方如发现货物质量/数量/重量与合同规定不符，除属于保险公司/或承运方责任外，买方可凭双方同意的检验机构出具的检验证明向卖方提出索赔，质量不符的索赔须于货物到达目的港之日起30天内提出，数量/重量不符的索赔须于货物到达目的港之日起15天内提出。卖方应于收到索赔通知30天内答复买方。\n货物到达目的港后，买方有义务及时清理货物，并采取适当的保护和维护措施(如防雨、检查电池、及时充电等)。',
    clause7AMain1:
      'In case quality and/or Quantity/weight are found by the Buyer to be not in conformity with the contract after arrival of the goods at the port of destination, the Buyer may lodge claims with the Seller supported by survey report issued by an inspection organization agreed upon by both parties, with the exception, however, of those claims for which the insurance company and/or the carrier(s), are to be held responsible. Claims for quality discrepancies shall be filed by the Buyer within 30 days after arrival of the goods at the port of destination, while discrepancies and claims of quantity/weight shall be filed by the Buyer within 15 days after arrival of the goods at the port of destination. The Seller shall, within 30 days after receipt of the notification of the claims, send a reply to the Buyer.',
    clause7AMain2:
      'After the cargo reaches at the destination port, the buyer is obliged to clear the cargo in time and adopt proper protection and maintenance measures (such as rain proof, check the battery and charge in due time). Should the loss and damage of the cargo or the failure of the parts are caused by the bad keeping and cargo transferring, the seller shall not hold accountable.',
    clause7BZh:
      'B. 买方已完全确认本合同中的货物符合买方所在国标准和相关法律规定。如因认证、海关清关、法律、市场原因导致清关失败，处罚甚至没收，不视为卖方违约。买方仍需承担包括按时付款在内所有的义务，。如卖方有任何损失，买方应承担相关赔偿责任。如买方有任何损失，买方自行承担相关责任。损失包括但不限于滞期费和行政处罚。',
    clause7BMain:
      'The Buyer has fully confirmed the commodity in this contract conforms to local approval standards and related legal provisions where the Buyer located. The Seller shall not be deemed to breach the contract for failing to clear the customs, be punished or even confiscated due to the homologation, customs clearance, laws and market. The Buyer still undertakes all the obligations including pay up on time. In case any loss to the Seller, the Buyer is responsible for compensation. And in case any loss to the Buyer, the Buyer shall bear at its own. The loss includes but not limited to demurrage charge and administrative penalty.',
    clause8Title: '不可抗力Force Majeure:',
    clause8BodyZh:
      '由于不可抗力因素，使卖方不能履行合同或者延期履行合同，卖方无须承违约责任，但卖方必须以书面形式通知买方。如果买方提出要求，卖方应向买方提供证明不可抗力发生证据。',
    clause8BodyMain:
      'The Seller shall not be held responsible for the delay in shipment or non-delivery of the goods due to Force Majeure causes. However, in such a case, the Seller shall inform the Buyer for the occurrence mentioned above in written form and if it is requested by the Buyer, shall also supply the Buyer with the documents attesting the existence of such a cause or causes.',
    clause9Title: '仲裁 Arbitration:',
    clause9BodyZh:
      '因执行本合同所发生的与本合同有关的一切争议，应通过双方友好协商，予以解决。如果协商不能解决问题，，则应提交中国国际经济与贸易仲裁委员会西南分会，仲裁时适用中国法律。该仲裁委员会决定是终局的，对双方均有约束力。有关仲裁费用，除法律另有规定外，由败诉方承担。',
    clause9BodyMain:
      'All disputes arising from the performance of this Contract shall be settled through friendly negotiation. In case no settlement can be reached, the dispute shall then be submitted to China International Economic and Trade Arbitration Commission Southwest Sub-Commission for arbitration in accordance with its rules in effect at the time of applying for arbitration, during which Chinese laws shall governs. The award of the arbitration shall be final and binding upon both parties. The official languages of arbitration shall be English.',
    clause10BodyZh:
      '本合同一式两份,买卖双方各执壹份，合同自签字或盖章之日起生效。中英文本具有同等法律效力。',
    clause10BodyMain:
      'This contract is made in English in two originals, each party shall hold one copy. Signed and stamped Scan and the original copy enjoy the equal value.',
    buyerSignLabel: '买方签字Signature of the Buyer:',
    sellerSignLabel: '卖方签字Signature of the Seller:',
  },

  fr: {
    titleZh: '外  销  合  同',
    titleMain: 'CONTRAT DE VENTE',
    buyerLabel: '买方 Acheteur：',
    addressLabel: '地址 Adresse :',
    telLabel: '电话 Tél：',
    sellerLabel: '卖方 Vendeur :',
    noLabel: '编号 N° :',
    dateLabel: '日期 Date :',
    signedAtLabel: '地点 Lieu :',
    beneficiaryName: 'Nom du bénéficiaire：',
    beneficiaryAccount: 'Numéro de compte：',
    swiftCode: 'Code SWIFT：',
    countryRegion: 'Pays/Région：',
    beneficiaryAddress: 'Adresse du bénéficiaire：',
    beneficiaryBank: 'Banque bénéficiaire：',
    beneficiaryBankAddress: 'Adresse de la banque：',
    bankCode: 'Code banque：',
    branchCode: 'Code guichet：',
    introZh: '买卖双方同意按下列条款由卖方出售，买方购进下列货物：',
    introMain:
      "Le vendeur accepte de vendre et l'acheteur accepte d'acheter les marchandises ci-dessous selon les termes et conditions énoncés ci-après :",
    colModelZh: '型号',
    colModelMain: 'Modèle',
    colDescZh: '货物名称及规格',
    colDescMain: 'Désignation et spécifications des marchandises',
    colQtyZh: '数量',
    colQtyMain: 'Quantité',
    colUnitZh: '单价',
    colUnitMain: 'Prix unitaire\n(USD)',
    colTotalZh: '金额',
    colTotalMain: 'Montant total\n(USD)',
    portOfLoadingLabel: '起运港 Port de chargement：',
    finalDestinationLabel: '目的港 Destination finale :',
    shippingTermsLabel: "运输条款 Conditions d'expédition：",
    totalPrefixWords: 'TOTAL : SOIT',
    transportRouteLabel: '运输路线 Itinéraire de transport :',
    modeOfShipmentLabel: "运输方式 Mode d'expédition :",
    timeOfShipmentLabel: "装运期限 Délai d'expédition :",
    partialShipmentLabel: '分批装运 Expédition partielle :',
    transshipmentLabel: '转运 Transbordement :',
    insuranceLabelZh: '运输保险：',
    insuranceLabelMain: 'Assurance transport :',
    allowedText: '允许 AUTORISÉ',
    notAllowedText: '不允许 NON AUTORISÉ',
    clause5Title: '检验 Inspection :',
    clause5BodyZh: '产品技术标准及市场特殊要求',
    clause5BodyMain: 'Normes techniques et exigences particulières du marché du produit',
    clause6Title:
      '产品技术标准及市场特殊要求 Normes techniques et exigences particulières du produit',
    clause6BodyZh:
      '对于本公司所指贸易产品的技术标准及市场特殊要求，双方将在本合同或合同附件中予以列明。若未列明，则按中国国家标准执行。',
    clause6BodyMain:
      'Les normes techniques et exigences particulières relatives aux produits faisant l’objet du présent contrat seront précisées dans le contrat ou ses annexes signées par les deux parties. À défaut, les normes nationales chinoises (GB) s’appliqueront.',
    clause7Title: '异议索赔 RÉCLAMATIONS ET LITIGES :',
    clause7AZh:
      'A. 货物到达目的港后，买方如发现货物质量/数量/重量与合同规定不符，除属于保险公司/或承运方责任外，买方可凭双方同意的检验机构出具的检验证明向卖方提出索赔，质量不符的索赔须于货物到达目的港之日起30天内提出，数量/重量不符的索赔须于货物到达目的港之日起15天内提出。卖方应于收到索赔通知30天内答复买方。\n货物到达目的港后，买方有义务及时清理货物，并采取适当的保护和维护措施(如防雨、检查电池、及时充电等)。',
    clause7AMain1:
      "Si la qualité, la quantité ou le poids des marchandises s'avèrent non conformes au contrat après leur arrivée au port de destination, l'Acheteur peut adresser une réclamation au Vendeur appuyée par un rapport d'inspection émis par un organisme agréé par les deux parties, à l'exception des cas relevant de la responsabilité de l'assureur ou du transporteur. Les réclamations relatives à la qualité doivent être présentées dans les 30 jours suivant l'arrivée au port de destination, et celles relatives à la quantité ou au poids dans les 15 jours. Le Vendeur répondra dans un délai de 30 jours à compter de la réception de la notification.",
    clause7AMain2:
      "Après l'arrivée des marchandises au port de destination, l'Acheteur est tenu de procéder au dédouanement en temps utile et de prendre les mesures de protection et d'entretien appropriées (protection contre la pluie, vérification et recharge des batteries). Le Vendeur ne pourra être tenu responsable des pertes ou dommages causés par une mauvaise conservation.",
    clause7BZh:
      'B. 买方已完全确认本合同中的货物符合买方所在国标准和相关法律规定。如因认证、海关清关、法律、市场原因导致清关失败，处罚甚至没收，不视为卖方违约。买方仍需承担包括按时付款在内所有的义务。如卖方有任何损失，买方应承担相关赔偿责任。如买方有任何损失，买方自行承担相关责任。损失包括但不限于滞期费和行政处罚。',
    clause7BMain:
      "L'Acheteur confirme pleinement que les marchandises objets du présent contrat sont conformes aux normes d'homologation et aux dispositions légales en vigueur dans le pays de destination. Tout échec de dédouanement, amende ou confiscation résultant des règles d'homologation, de douane, de législation ou du marché ne constitue pas une violation du contrat par le Vendeur. L'Acheteur demeure tenu de toutes ses obligations, y compris le paiement à l'échéance, et supportera tous frais de surestaries ou sanctions administratives.",
    clause8Title: '不可抗力 Force Majeure :',
    clause8BodyZh:
      '由于不可抗力因素，使卖方不能履行合同或者延期履行合同，卖方无须承担违约责任，但卖方必须以书面形式通知买方。如果买方提出要求，卖方应向买方提供证明不可抗力发生证据。',
    clause8BodyMain:
      "Le Vendeur ne sera pas tenu responsable de tout retard d'expédition ou défaut de livraison dû à un cas de Force Majeure. Dans un tel cas, le Vendeur informera l'Acheteur par écrit et fournira, sur demande, les justificatifs officiels attestant de cet événement.",
    clause9Title: '仲裁 Arbitrage :',
    clause9BodyZh:
      '因执行本合同所发生的与本合同有关的一切争议，应通过双方友好协商予以解决。如果协商不能解决问题，则应提交中国国际经济与贸易仲裁委员会西南分会，仲裁时适用中国法律。该仲裁委员会决定是终局的，对双方均有约束力。有关仲裁费用，除法律另有规定外，由败诉方承担。',
    clause9BodyMain:
      "Tout litige découlant de l'exécution du présent Contrat sera réglé à l'amiable. À défaut d'accord, le différend sera soumis à la Sous-commission du Sud-Ouest de la CIETAC conformément au droit chinois et à son règlement en vigueur. La sentence arbitrale est définitive et obligatoire pour les deux parties.",
    clause10BodyZh:
      '本合同一式两份，买卖双方各执壹份，合同自签字或盖章之日起生效。本文本具有同等法律效力。',
    clause10BodyMain:
      'Le présent contrat est établi en deux exemplaires originaux, chaque partie en conservant un. Les copies scannées signées et cachetées ont la même valeur juridique que les originaux.',
    buyerSignLabel: "买方签字 Signature de l'Acheteur :",
    sellerSignLabel: '卖方签字 Signature du Vendeur :',
  },

  es: {
    titleZh: '外  销  合  同',
    titleMain: 'CONTRATO DE VENTA',
    buyerLabel: '买方 Comprador：',
    addressLabel: '地址 Dirección:',
    telLabel: '电话 Tel：',
    sellerLabel: '卖方 Vendedor:',
    noLabel: '编号 N.º:',
    dateLabel: '日期 Fecha:',
    signedAtLabel: '地点 Firmado en:',
    beneficiaryName: 'Nombre del beneficiario：',
    beneficiaryAccount: 'Número de cuenta：',
    swiftCode: 'Código SWIFT：',
    countryRegion: 'País/Región：',
    beneficiaryAddress: 'Dirección del beneficiario：',
    beneficiaryBank: 'Banco beneficiario：',
    beneficiaryBankAddress: 'Dirección del banco：',
    bankCode: 'Código bancario：',
    branchCode: 'Código de sucursal：',
    introZh: '买卖双方同意按下列条款由卖方出售，买方购进下列货物：',
    introMain:
      'El vendedor acuerda vender y el comprador acuerda comprar las mercancías abajo mencionadas bajo los términos y condiciones establecidos a continuación:',
    colModelZh: '型号',
    colModelMain: 'Modelo',
    colDescZh: '货物名称及规格',
    colDescMain: 'Descripción y especificaciones de la mercancía',
    colQtyZh: '数量',
    colQtyMain: 'Cantidad',
    colUnitZh: '单价',
    colUnitMain: 'Precio unitario\n(USD)',
    colTotalZh: '金额',
    colTotalMain: 'Importe total\n(USD)',
    portOfLoadingLabel: '起运港 Puerto de carga：',
    finalDestinationLabel: '目的港 Destino final:',
    shippingTermsLabel: '运输条款 Términos de envío：',
    totalPrefixWords: 'TOTAL: SON',
    transportRouteLabel: '运输路线 Ruta de transporte:',
    modeOfShipmentLabel: '运输方式 Modo de envío :',
    timeOfShipmentLabel: '装运期限 Plazo de envío:',
    partialShipmentLabel: '分批装运 Envío parcial:',
    transshipmentLabel: '转运 Transbordo:',
    insuranceLabelZh: '运输保险：',
    insuranceLabelMain: 'Seguro de transporte:',
    allowedText: '允许 PERMITIDO',
    notAllowedText: '不允许 NO PERMITIDO',
    clause5Title: '检验 Inspección:',
    clause5BodyZh: '产品技术标准及市场特殊要求',
    clause5BodyMain: 'Estándares técnicos y requisitos especiales de mercado del producto',
    clause6Title:
      '产品技术标准及市场特殊要求 Estándares técnicos y requisitos especiales de mercado del producto',
    clause6BodyZh:
      '对于本公司所指贸易产品的技术标准及市场特殊要求，双方将在本合同或合同附件中予以列明。若未列明，则按中国国家标准执行。',
    clause6BodyMain:
      'Respecto a las normas técnicas y requisitos especiales del mercado para los productos objeto de este contrato, se detallarán en el contrato o en un anexo firmado por ambas partes. En caso contrario, se aplicarán las normas nacionales chinas (GB).',
    clause7Title: '异议索赔 DISCREPANCIAS Y RECLAMACIONES:',
    clause7AZh:
      'A. 货物到达目的港后，买方如发现货物质量/数量/重量与合同规定不符，除属于保险公司/或承运方责任外，买方可凭双方同意的检验机构出具的检验证明向卖方提出索赔，质量不符的索赔须于货物到达目的港之日起30天内提出，数量/重量不符的索赔须于货物到达目的港之日起15天内提出。卖方应于收到索赔通知30天内答复买方。\n货物到达目的港后，买方有义务及时清理货物，并采取适当的保护和维护措施(如防雨、检查电池、及时充电等)。',
    clause7AMain1:
      'En caso de que la calidad, cantidad o peso de la mercancía no se ajusten al contrato tras su llegada al puerto de destino, el Comprador podrá presentar una reclamación al Vendedor respaldada por un informe de inspección emitido por una entidad acordada por ambas partes, salvo responsabilidad de la aseguradora o del transportista. Las reclamaciones por calidad deberán presentarse dentro de los 30 días posteriores a la llegada al puerto de destino, y las de cantidad o peso dentro de los 15 días. El Vendeor responderá dentro de los 30 días siguientes a la notificación.',
    clause7AMain2:
      'Una vez que la carga llegue al puerto de destino, el Comprador está obligado a despacharla a tiempo y adoptar medidas adecuadas de protección y mantenimiento (protección contra lluvia, revisión y carga de batería). El Vendedor no será responsable de daños causados por custodia inadecuada.',
    clause7BZh:
      'B. 买方已完全确认本合同中的货物符合买方所在国标准和相关法律规定。如因认证、海关清关、法律、市场原因导致清关失败，处罚甚至没收，不视为卖方违约。买方仍需承担包括按时付款在内所有的义务。如卖方有任何损失，买方应承担相关赔偿责任。如买方有任何损失，买方自行承担相关责任。损失包括但不限于滞期费和行政处罚。',
    clause7BMain:
      'El Comprador confirma plenamente que la mercancía objeto de este contrato cumple con las normas de homologación y disposiciones legales vigentes en su país. El Vendedor no será considerado en incumplimiento por fallas de despacho aduanero, multas o decomisos debidos a homologación, aduanas o leyes locales. El Comprador mantiene todas sus obligaciones, incluido el pago puntual, y asumirá cualquier estadía o sanción administrativa.',
    clause8Title: '不可抗力 Fuerza Mayor:',
    clause8BodyZh:
      '由于不可抗力因素，使卖方不能履行合同或者延期履行合同，卖方无须承担违约责任，但卖方必须以书面形式通知买方。如果买方提出要求，卖方应向买方提供证明不可抗力发生证据。',
    clause8BodyMain:
      'El Vendedor no será responsable por retrasos en el embarque o falta de entrega debidos a causas de Fuerza Mayor. En tal caso, el Vendedor notificará por escrito al Comprador y, si este lo solicita, proporcionará los documentos justificativos correspondientes.',
    clause9Title: '仲裁 Arbitraje:',
    clause9BodyZh:
      '因执行本合同所发生的与本合同有关的一切争议，应通过双方友好协商予以解决。如果协商不能解决问题，则应提交中国国际经济与贸易仲裁委员会西南分会，仲裁时适用中国法律。该仲裁委员会决定是终局的，对双方均有约束力。有关仲裁费用，除法律另有规定外，由败诉方承担。',
    clause9BodyMain:
      'Todas las disputas derivadas de la ejecución de este Contrato se resolverán mediante negociación amistosa. De no alcanzarse acuerdo, la disputa se someterá a la Subcomisión Suroeste de CIETAC conforme a las leyes de China y su reglamento vigente. El laudo arbitral será definitivo y vinculante para ambas partes.',
    clause10BodyZh:
      '本合同一式两份，买卖双方各执壹份，合同自签字或盖章之日起生效。本文本具有同等法律效力。',
    clause10BodyMain:
      'Este contrato se firma en dos ejemplares originales, conservando cada parte una copia. Las copias escaneadas firmadas y selladas tienen el mismo valor legal que los originales.',
    buyerSignLabel: '买方签字 Firma del Comprador:',
    sellerSignLabel: '卖方签字 Firma del Vendedor:',
  },
};
