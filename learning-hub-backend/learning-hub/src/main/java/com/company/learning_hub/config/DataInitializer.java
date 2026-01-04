package com.company.learning_hub.config;

import java.util.Arrays;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.company.learning_hub.model.Section;
import com.company.learning_hub.model.SectionItem;
import com.company.learning_hub.repository.SectionRepository;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private SectionRepository sectionRepository;

    @Override
    public void run(String... args) throws Exception {
        // Очищаем старые данные
        sectionRepository.deleteAll();

        // Раздел "Встреча машины"
        Section carMeeting = new Section();
        carMeeting.setTitle("🚗 Встреча машины");
        carMeeting.setDescription("Полный процесс встречи, оформления автомобилей и работы с тарой");
        carMeeting.setIcon("🚗");
        carMeeting.setGradient("from-blue-500 to-cyan-500");
        carMeeting.setOrderIndex(1);

        SectionItem carItem1 = new SectionItem();
        carItem1.setTitle("Подготовка документов");
        carItem1.setContent("## Необходимые документы для встречи машины:\n\n" +
                "✅ Товарно-транспортная накладная (ТТН) - 2 экземпляра\n" +
                "✅ Счет-фактура\n" +
                "✅ Сертификат качества\n" +
                "✅ Ветеринарное свидетельство (для пищевой продукции)\n" +
                "✅ Доверенность на водителя\n" +
                "✅ Паспорт транспортного средства\n\n" +
                "<b>Важно</b>: Проверить соответствие данных в документах с фактическим грузом");
        carItem1.setType("TEXT");
        carItem1.setOrderIndex(1);
        carItem1.setSection(carMeeting);

        SectionItem carItem2 = new SectionItem();
        carItem2.setTitle("Внешний осмотр автомобиля");
        carItem2.setContent("### Поэтапный осмотр транспортного средства:\n\n" +
                "1. **Состояние кузова**\n" +
                "   - Проверить на отсутствие вмятин, царапин\n" +
                "   - Осмотреть целостность лакокрасочного покрытия\n" +
                "   - Проверить состояние номерных знаков\n\n" +
                "2. **Пломбы и seals**\n" +
                "   - Убедиться в целостности пломб\n" +
                "   - Проверить соответствие номеров пломб в документах\n" +
                "   - Зафиксировать состояние seals\n\n" +
                "3. **Стекло и зеркала**\n" +
                "   - Проверить целостность стекол\n" +
                "   - Осмотреть зеркала заднего вида");
        carItem2.setType("CHECKLIST");
        carItem2.setOrderIndex(2);
        carItem2.setSection(carMeeting);

        SectionItem carItem3 = new SectionItem();
        carItem3.setTitle("Забор тары");
        carItem3.setContent("## Процесс возврата тары:\n\n" +
                "### Документы для забора тары:\n" +
                "📄 Акт возврата тары\n" +
                "📄 ТТН на возврат\n" +
                "📄 Счет-фактура\n\n" +
                "### Процесс:\n" +
                "1. **Проверить состояние тары**\n" +
                "   - Отсутствие повреждений\n" +
                "   - Чистота\n" +
                "   - Комплектность\n\n" +
                "2. **Взвешивание**\n" +
                "   - Зафиксировать вес брутто/нетто\n" +
                "   - Сверить с документами\n\n" +
                "3. **Оформление**\n" +
                "   - Подписать акты\n" +
                "   - Передать копии документов водителю\n" +
                "   - Оригиналы направить в бухгалтерию");
        carItem3.setType("TEXT");
        carItem3.setOrderIndex(3);
        carItem3.setSection(carMeeting);

        SectionItem carItem4 = new SectionItem();
        carItem4.setTitle("Разгрузка и приемка");
        carItem4.setContent("### Контрольный список при разгрузке:\n\n" +
                "🔹 **Проверка маркировки**\n" +
                "   - Соответствие артикулов\n" +
                "   - Сроки годности\n" +
                "   - Партии\n\n" +
                "🔹 **Количественная приемка**\n" +
                "   - Сверка количества по ТТН\n" +
                "   - Пересчет/взвешивание\n\n" +
                "🔹 **Качественная приемка**\n" +
                "   - Внешний вид товара\n" +
                "   - Отсутствие повреждений\n" +
                "   - Соответствие температурному режиму");
        carItem4.setType("CHECKLIST");
        carItem4.setOrderIndex(4);
        carItem4.setSection(carMeeting);

        SectionItem testImageItem = new SectionItem();
        testImageItem.setTitle("Тестовое изображение");
        testImageItem.setContent("Это тестовое изображение для проверки работы:");
        testImageItem.setType("IMAGE");
        testImageItem.setImageUrl("static/uploads/image.jpg"); // Убедитесь что файл существует
        testImageItem.setOrderIndex(99);
        testImageItem.setSection(carMeeting);

        carMeeting.setItems(Arrays.asList(carItem1, carItem2, carItem3, carItem4, testImageItem));

        // Раздел "Оформление документов"
        Section documentation = new Section();
        documentation.setTitle("📋 Оформление документов");
        documentation.setDescription("Процессы документооборота и работа с первичной документацией");
        documentation.setIcon("📋");
        documentation.setGradient("from-green-500 to-emerald-500");
        documentation.setOrderIndex(2);

        SectionItem docItem1 = new SectionItem();
        docItem1.setTitle("ТТН и сопроводительные документы");
        docItem1.setContent("## Товарно-транспортная накладная:\n\n" +
                "### Обязательные реквизиты:\n" +
                "• Номер и дата составления\n" +
                "• Данные грузоотправителя и грузополучателя\n" +
                "• Данные перевозчика\n" +
                "• Информация о товаре:\n" +
                "  - Наименование\n" +
                "  - Количество\n" +
                "  - Цена\n" +
                "  - Сумма\n" +
                "  - НДС\n\n" +
                "### Процесс обработки:\n" +
                "1. Проверить заполнение всех полей\n" +
                "2. Сверить подписи и печати\n" +
                "3. Зарегистрировать в журнале\n" +
                "4. Передать в бухгалтерию");
        docItem1.setType("TEXT");
        docItem1.setOrderIndex(1);
        docItem1.setSection(documentation);

        SectionItem docItem2 = new SectionItem();
        docItem2.setTitle("Акты выполненных работ");
        docItem2.setContent("## Оформление актов:\n\n" +
                "### Виды актов:\n" +
                "📝 Акт приемки товара\n" +
                "📝 Акт возврата тары\n" +
                "📝 Акт расхождений\n" +
                "📝 Акт оказания услуг\n\n" +
                "### Порядок оформления:\n" +
                "1. **Заполнение шапки**\n" +
                "   - Дата и место составления\n" +
                "   - Состав комиссии\n\n" +
                "2. **Основная часть**\n" +
                "   - Описание работ/товаров\n" +
                "   - Выявленные расхождения\n\n" +
                "3. **Заключительная часть**\n" +
                "   - Выводы комиссии\n" +
                "   - Подписи сторон");
        docItem2.setType("TEXT");
        docItem2.setOrderIndex(2);
        docItem2.setSection(documentation);

        documentation.setItems(Arrays.asList(docItem1, docItem2));

        // Раздел "Работа с заказами"
        Section orders = new Section();
        orders.setTitle("📦 Работа с заказами");
        orders.setDescription("Процессы обработки заказов и перевод в статус TO");
        orders.setIcon("📦");
        orders.setGradient("from-orange-500 to-red-500");
        orders.setOrderIndex(3);

        SectionItem orderItem1 = new SectionItem();
        orderItem1.setTitle("Создание заказа");
        orderItem1.setContent("## Процесс создания заказа в системе:\n\n" +
                "### Шаги создания:\n" +
                "1. **Ввод данных клиента**\n" +
                "   - Выбор из базы или создание нового\n" +
                "   - Проверка реквизитов\n\n" +
                "2. **Формирование состава заказа**\n" +
                "   - Добавление товарных позиций\n" +
                "   - Указание количеств\n" +
                "   - Применение скидок\n\n" +
                "3. **Условия поставки**\n" +
                "   - Дата отгрузки\n" +
                "   - Способ доставки\n" +
                "   - Условия оплаты");
        orderItem1.setType("TEXT");
        orderItem1.setOrderIndex(1);
        orderItem1.setSection(orders);

        SectionItem orderItem2 = new SectionItem();
        orderItem2.setTitle("Перевод заказа в TO");
        orderItem2.setContent("## Процесс перевода заказа на покупку в TO:\n\n" +
                "### Условия для перевода:\n" +
                "✅ Заказ подтвержден клиентом\n" +
                "✅ Проведена проверка кредитного лимита\n" +
                "✅ Согласованы сроки поставки\n" +
                "✅ Подтверждена доступность товара\n\n" +
                "### Процесс перевода:\n" +
                "1. **Проверка заказа**\n" +
                "   - Сверка всех параметров\n" +
                "   - Проверка особых условий\n\n" +
                "2. **Создание TO**\n" +
                "   - Автоматическое создание на основе заказа\n" +
                "   - Привязка к заказу клиента\n\n" +
                "3. **Согласование**\n" +
                "   - Отправка на согласование\n" +
                "   - Получение подтверждения\n\n" +
                "4. **Передача в отдел закупок**\n" +
                "   - Уведомление ответственных\n" +
                "   - Контроль исполнения");
        orderItem2.setType("TEXT");
        orderItem2.setOrderIndex(2);
        orderItem2.setSection(orders);

        SectionItem orderItem3 = new SectionItem();
        orderItem3.setTitle("Контроль исполнения");
        orderItem3.setContent("### Мониторинг статусов заказов:\n\n" +
                "🔹 **Статусы заказа:**\n" +
                "• Новый\n" +
                "• Подтвержден\n" +
                "• Передан в TO\n" +
                "• В процессе закупки\n" +
                "• Частично отгружен\n" +
                "• Полностью выполнен\n" +
                "• Отменен\n\n" +
                "🔹 **Контрольные точки:**\n" +
                "• Ежедневная сверка статусов\n" +
                "• Уведомление клиентов об изменениях\n" +
                "• Эскалация при задержках");
        orderItem3.setType("CHECKLIST");
        orderItem3.setOrderIndex(3);
        orderItem3.setSection(orders);

        orders.setItems(Arrays.asList(orderItem1, orderItem2, orderItem3));

        // Сохраняем все разделы
        sectionRepository.saveAll(Arrays.asList(carMeeting, documentation, orders));

        System.out.println("✅ Demo data initialized successfully!");
        System.out.println("📊 Created sections:");
        System.out.println("   - " + carMeeting.getTitle());
        System.out.println("   - " + documentation.getTitle());
        System.out.println("   - " + orders.getTitle());
    }
}